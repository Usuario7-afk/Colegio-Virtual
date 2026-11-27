import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Asignacion } from '../../core/models/asignacion.model';
import { Curso } from '../../core/models/curso.model';
import { Docente } from '../../core/models/docente.model';
import { AsignacionService } from '../../core/services/asignacion.service';
import { CursoService } from '../../core/services/curso.service';
import { DocenteService } from '../../core/services/docente.service';
import { MensajeService } from '../../core/services/mensaje.service';

@Component({
  selector: 'app-asignacion-form',
  standalone: false,
  templateUrl: './asignacion-form.component.html'
})
export class AsignacionFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private asignacionService = inject(AsignacionService);
  private docenteService = inject(DocenteService);
  private cursoService = inject(CursoService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  idAsignacion: number | null = null;
  docentes = signal<Docente[]>([]);
  cursos = signal<Curso[]>([]);
  guardando = signal(false);

  form = this.fb.nonNullable.group({
    idDocente: this.fb.control<number | null>(null, Validators.required),
    idCurso: this.fb.control<number | null>(null, Validators.required),
    estado: [1]
  });

  get esEdicion(): boolean {
    return this.idAsignacion !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.idAsignacion = id ? Number(id) : null;

    this.docenteService
      .listarDocentes()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.docentes.set(datos), error: () => {} });

    this.cursoService
      .listarCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.cursos.set(datos.filter((c) => c.estado === 1)), error: () => {} });

    if (this.esEdicion) {
      this.asignacionService.unaAsignacion(this.idAsignacion!).subscribe({
        next: (a) => this.form.patchValue({ idDocente: a.idDocente, idCurso: a.idCurso, estado: a.estado ?? 1 }),
        error: () => this.router.navigate(['/asignaciones'])
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue();
    const asignacion: Asignacion = {
      idDocente: datos.idDocente!,
      idCurso: datos.idCurso!,
      estado: datos.estado
    };

    this.guardando.set(true);
    const peticion = this.esEdicion
      ? this.asignacionService.actualizarAsignacion(this.idAsignacion!, asignacion)
      : this.asignacionService.registrarAsignacion(asignacion);

    peticion.subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.router.navigate(['/asignaciones']);
      },
      error: () => this.guardando.set(false)
    });
  }
}
