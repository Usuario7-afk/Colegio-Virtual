import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Curso } from '../../core/models/curso.model';
import { Seccion } from '../../core/models/seccion.model';
import { CursoService } from '../../core/services/curso.service';
import { MensajeService } from '../../core/services/mensaje.service';
import { SeccionService } from '../../core/services/seccion.service';

@Component({
  selector: 'app-curso-form',
  standalone: false,
  templateUrl: './curso-form.component.html'
})
export class CursoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cursoService = inject(CursoService);
  private seccionService = inject(SeccionService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  idCurso: number | null = null;
  secciones = signal<Seccion[]>([]);
  guardando = signal(false);

  form = this.fb.nonNullable.group({
    idSeccion: this.fb.control<number | null>(null, Validators.required),
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    descripcion: ['', Validators.maxLength(500)],
    estado: [1]
  });

  get esEdicion(): boolean {
    return this.idCurso !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.idCurso = id ? Number(id) : null;

    this.seccionService
      .listarSecciones()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.secciones.set(datos), error: () => {} });

    if (this.esEdicion) {
      this.cursoService.unCurso(this.idCurso!).subscribe({
        next: (c) =>
          this.form.patchValue({
            idSeccion: c.idSeccion,
            nombre: c.nombre,
            descripcion: c.descripcion ?? '',
            estado: c.estado ?? 1
          }),
        error: () => this.router.navigate(['/cursos'])
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue();
    const curso: Curso = {
      idCurso: this.idCurso ?? undefined,
      idSeccion: datos.idSeccion!,
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      estado: datos.estado
    };

    this.guardando.set(true);
    const peticion = this.esEdicion
      ? this.cursoService.actualizarCurso(this.idCurso!, curso)
      : this.cursoService.registrarCurso(curso);

    peticion.subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.router.navigate(['/cursos']);
      },
      error: () => this.guardando.set(false)
    });
  }
}
