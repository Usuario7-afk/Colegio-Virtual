import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { concatMap, from, toArray } from 'rxjs';
import { Nota, NotaAlumno } from '../../core/models/nota.model';
import { MensajeService } from '../../core/services/mensaje.service';
import { NotaService } from '../../core/services/nota.service';
import {
  calificacionValidator,
  ponderacionValidator,
  sumaPonderacionValidator
} from '../../shared/validators/nota.validator';

@Component({
  selector: 'app-nota-form',
  standalone: false,
  templateUrl: './nota-form.component.html'
})
export class NotaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private notaService = inject(NotaService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  idCurso = Number(this.route.parent?.snapshot.paramMap.get('idCurso'));
  idNota: number | null = null;
  idAlumno: number | null = null;

  alumno = signal<NotaAlumno | null>(null);
  disponible = signal(100);
  espacios = signal(NotaService.MAXIMO_NOTAS);
  guardando = signal(false);

  // FormArray: una fila por evaluacion, se pueden agregar hasta completar las 3 notas
  form = this.fb.nonNullable.group({
    evaluaciones: this.fb.array([this.crearFila()], [sumaPonderacionValidator(() => this.disponible())])
  });

  get evaluaciones() {
    return this.form.controls.evaluaciones;
  }

  get esEdicion(): boolean {
    return this.idNota !== null;
  }

  // peso que se esta usando entre todas las filas del formulario
  get pesoUsado(): number {
    return this.evaluaciones.controls.reduce((suma, f) => suma + Number(f.controls.ponderacion.value ?? 0), 0);
  }

  private crearFila(nombre = '', calificacion: number | null = null, ponderacion: number | null = null) {
    return this.fb.nonNullable.group({
      nombreEvaluacion: [nombre, [Validators.required, Validators.maxLength(100)]],
      calificacion: this.fb.control<number | null>(calificacion, [Validators.required, calificacionValidator()]),
      ponderacion: this.fb.control<number | null>(ponderacion, [
        Validators.required,
        ponderacionValidator(() => this.disponible())
      ])
    });
  }

  ngOnInit(): void {
    const parametros = this.route.snapshot.paramMap;
    this.idNota = parametros.has('idNota') ? Number(parametros.get('idNota')) : null;
    this.idAlumno = parametros.has('idAlumno') ? Number(parametros.get('idAlumno')) : null;

    // se traen las notas del curso para saber cuantas notas y cuanto peso le quedan al alumno
    this.notaService.listarNotasCurso(this.idCurso).subscribe({
      next: (registros) => {
        const registro = this.esEdicion
          ? registros.find((r) => r.notas.some((n) => n.idNota === this.idNota))
          : registros.find((r) => r.idAlumno === this.idAlumno);

        if (!registro) {
          this.mensajes.error('No se encontró al alumno en este curso');
          this.volver();
          return;
        }
        if (!this.esEdicion && registro.notas.length >= NotaService.MAXIMO_NOTAS) {
          this.mensajes.aviso('El alumno ya tiene sus 3 notas registradas');
          this.volver();
          return;
        }

        this.alumno.set(registro);
        this.idAlumno = registro.idAlumno;
        const otras = registro.notas.filter((n) => n.idNota !== this.idNota);
        this.disponible.set(100 - otras.reduce((suma, n) => suma + Number(n.ponderacion), 0));
        this.espacios.set(this.esEdicion ? 1 : NotaService.MAXIMO_NOTAS - registro.notas.length);

        const nota = registro.notas.find((n) => n.idNota === this.idNota);
        // se rellena la primera fila que ya existe en el FormArray
        if (nota) {
          this.evaluaciones.at(0).patchValue({
            nombreEvaluacion: nota.nombreEvaluacion,
            calificacion: Number(nota.calificacion),
            ponderacion: Number(nota.ponderacion)
          });
        } else {
          this.evaluaciones.at(0).patchValue({ nombreEvaluacion: `Evaluación ${registro.notas.length + 1}` });
        }
      },
      error: () => this.volver()
    });
  }

  agregarFila(): void {
    if (this.evaluaciones.length >= this.espacios()) {
      return;
    }
    const numero = (this.alumno()?.notas.length ?? 0) + this.evaluaciones.length + 1;
    this.evaluaciones.push(this.crearFila(`Evaluación ${numero}`));
  }

  quitarFila(indice: number): void {
    if (this.evaluaciones.length > 1) {
      this.evaluaciones.removeAt(indice);
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const notas: Nota[] = this.evaluaciones.getRawValue().map((fila) => ({
      idCurso: this.idCurso,
      idAlumno: this.idAlumno!,
      nombreEvaluacion: fila.nombreEvaluacion.trim(),
      calificacion: Number(fila.calificacion),
      ponderacion: Number(fila.ponderacion)
    }));

    this.guardando.set(true);

    if (this.esEdicion) {
      this.notaService.actualizarNota(this.idNota!, notas[0]).subscribe({
        next: (resp) => {
          this.mensajes.exito(resp.mensaje);
          this.volver();
        },
        error: () => this.guardando.set(false)
      });
      return;
    }

    // las notas se registran una por una, en orden
    from(notas)
      .pipe(
        concatMap((nota) => this.notaService.registrarNota(nota)),
        toArray()
      )
      .subscribe({
        next: (respuestas) => {
          this.mensajes.exito(
            respuestas.length === 1 ? 'Nota registrada correctamente' : `${respuestas.length} notas registradas correctamente`
          );
          this.volver();
        },
        error: () => this.guardando.set(false)
      });
  }

  volver(): void {
    this.router.navigate(['/notas/curso', this.idCurso]);
  }
}
