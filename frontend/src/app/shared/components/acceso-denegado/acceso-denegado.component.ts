import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-acceso-denegado',
  standalone: false,
  template: `
    <div class="pagina-estado">
      <div class="text-center">
        <i class="bi bi-shield-lock text-danger" style="font-size: 4rem"></i>
        <h3 class="mt-2">Acceso denegado</h3>
        <p class="text-muted mb-1">
          Tu rol ({{ auth.usuario()?.rol | rol }}) no tiene permiso para entrar a esta sección.
        </p>
        @if (ruta) {
          <p class="text-muted small">Ruta solicitada: <code>{{ ruta }}</code></p>
        }
        <a class="btn btn-primary" [routerLink]="auth.rutaInicio()"><i class="bi bi-house"></i> Ir a mi inicio</a>
      </div>
    </div>
  `
})
export class AccesoDenegadoComponent {
  auth = inject(AuthService);
  ruta = inject(ActivatedRoute).snapshot.queryParamMap.get('ruta');
}
