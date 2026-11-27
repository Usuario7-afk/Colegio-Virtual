import { Component, OnInit, Type, inject, signal } from '@angular/core';
import { NombreRol } from '../core/models/rol.model';
import { AuthService } from '../core/services/auth.service';

// cada panel se descarga solo cuando el usuario tiene ese rol
const PANELES: Record<NombreRol, () => Promise<Type<unknown>>> = {
  ADMIN: () => import('./paneles/admin-panel.component').then((m) => m.AdminPanelComponent),
  DOCENTE: () => import('./paneles/docente-panel.component').then((m) => m.DocentePanelComponent),
  ALUMNO: () => import('./paneles/alumno-panel.component').then((m) => m.AlumnoPanelComponent)
};

@Component({
  selector: 'app-dashboard',
  standalone: false,
  template: `
    <div class="mb-4">
      <h3 class="titulo-pagina mb-0">Hola, {{ auth.usuario()?.nombre }}</h3>
      <small class="text-muted">Panel de {{ auth.usuario()?.rol | rol }}</small>
    </div>
    @if (panel()) {
      <ng-container *ngComponentOutlet="panel()"></ng-container>
    } @else {
      <div class="text-center py-5"><div class="spinner-border text-primary"></div></div>
    }
  `
})
export class DashboardComponent implements OnInit {
  auth = inject(AuthService);
  panel = signal<Type<unknown> | null>(null);

  ngOnInit(): void {
    const rol = this.auth.getRol();
    if (rol) {
      PANELES[rol]().then((componente) => this.panel.set(componente));
    }
  }
}
