import { Component, EventEmitter, Output, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  auth = inject(AuthService);
  mostrarConfirmacion = false;

  @Output() alternarMenu = new EventEmitter<void>();

  cerrarSesion(): void {
    this.mostrarConfirmacion = false;
    this.auth.logout();
  }
}
