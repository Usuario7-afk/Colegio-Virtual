import { formatDate } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Alumno } from '../../core/models/alumno.model';
import { Matricula } from '../../core/models/matricula.model';
import { Seccion } from '../../core/models/seccion.model';
import { AlumnoService } from '../../core/services/alumno.service';
import { MatriculaService } from '../../core/services/matricula.service';
import { MensajeService } from '../../core/services/mensaje.service';
import { SeccionService } from '../../core/services/seccion.service';

@Component({
  selector: 'app-matricula-form',
  standalone: false,
  templateUrl: './matricula-form.component.html'
})
export class MatriculaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private matriculaService = inject(MatriculaService);
  private alumnoService = inject(AlumnoService);
  private seccionService = inject(SeccionService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  idMatricula: number | null = null;
  alumnos = signal<Alumno[]>([]);
  secciones = signal<Seccion[]>([]);
  guardando = signal(false);

  form = this.fb.nonNullable.group({
    idAlumno: this.fb.control<number | null>(null, Validators.required),
    idSeccion: this.fb.control<number | null>(null, Validators.required),
    fechaMatricula: [formatDate(new Date(), 'yyyy-MM-dd', 'es-PE'), Validators.required],
    estado: [1]
  });

  get esEdicion(): boolean {
    return this.idMatricula !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.idMatricula = id ? Number(id) : null;

    this.alumnoService
      .listarAlumnos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.alumnos.set(datos), error: () => {} });

    this.seccionService
      .listarSecciones()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.secciones.set(datos.filter((s) => s.estado === 1)), error: () => {} });

    if (this.esEdicion) {
      this.matriculaService.unaMatricula(this.idMatricula!).subscribe({
        next: (m) =>
          this.form.patchValue({
            idAlumno: m.idAlumno,
            idSeccion: m.idSeccion,
            fechaMatricula: m.fechaMatricula,
            estado: m.estado ?? 1
          }),
        error: () => this.router.navigate(['/matriculas'])
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue();
    const matricula: Matricula = {
      idAlumno: datos.idAlumno!,
      idSeccion: datos.idSeccion!,
      fechaMatricula: datos.fechaMatricula,
      estado: datos.estado
    };

    this.guardando.set(true);
    const peticion = this.esEdicion
      ? this.matriculaService.actualizarMatricula(this.idMatricula!, matricula)
      : this.matriculaService.registrarMatricula(matricula);

    peticion.subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.router.navigate(['/matriculas']);
      },
      error: () => this.guardando.set(false)
    });
  }
}
