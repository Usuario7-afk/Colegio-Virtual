import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Seccion } from '../../core/models/seccion.model';
import { MensajeService } from '../../core/services/mensaje.service';
import { SeccionService } from '../../core/services/seccion.service';

@Component({
  selector: 'app-seccion-form',
  standalone: false,
  templateUrl: './seccion-form.component.html'
})
export class SeccionFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private seccionService = inject(SeccionService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  idSeccion: number | null = null;
  guardando = signal(false);

  form = this.fb.nonNullable.group({
    nombreSeccion: ['', [Validators.required, Validators.maxLength(50)]],
    periodoAcademico: [String(new Date().getFullYear()), [Validators.required, Validators.maxLength(20)]],
    capacidadMaxima: [30, [Validators.required, Validators.min(1), Validators.max(60)]],
    estado: [1]
  });

  get esEdicion(): boolean {
    return this.idSeccion !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.idSeccion = id ? Number(id) : null;

    if (this.esEdicion) {
      this.seccionService.unaSeccion(this.idSeccion!).subscribe({
        next: (s) =>
          this.form.patchValue({
            nombreSeccion: s.nombreSeccion,
            periodoAcademico: s.periodoAcademico,
            capacidadMaxima: s.capacidadMaxima,
            estado: s.estado ?? 1
          }),
        error: () => this.router.navigate(['/secciones'])
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const seccion: Seccion = { ...this.form.getRawValue() };
    seccion.nombreSeccion = seccion.nombreSeccion.trim();

    this.guardando.set(true);
    const peticion = this.esEdicion
      ? this.seccionService.actualizarSeccion(this.idSeccion!, seccion)
      : this.seccionService.registrarSeccion(seccion);

    peticion.subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.router.navigate(['/secciones']);
      },
      error: () => this.guardando.set(false)
    });
  }
}
