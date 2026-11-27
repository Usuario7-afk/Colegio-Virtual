import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-no-encontrado',
  standalone: false,
  template: `
    <div class="pagina-estado">
      <div class="text-center">
        <h1 class="display-1 fw-bold text-primary">404</h1>
        <h4>Página no encontrada</h4>
        <p class="text-muted">La ruta que buscas no existe o fue movida.</p>
        <a class="btn btn-primary" [routerLink]="auth.isLoggedIn() ? auth.rutaInicio() : '/login'">
          <i class="bi bi-house"></i> Volver al inicio
        </a>
      </div>
    </div>
  `
})
export class NoEncontradoComponent {
  auth = inject(AuthService);
}
