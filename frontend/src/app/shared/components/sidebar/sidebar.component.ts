import { Component, EventEmitter, Input, Output, computed, inject } from '@angular/core';
import { OpcionMenu } from '../../../core/models/menu.model';
import { AuthService } from '../../../core/services/auth.service';

const MENU: OpcionMenu[] = [
  { texto: 'Inicio', ruta: '/dashboard', icono: 'bi-speedometer2', roles: ['ADMIN', 'DOCENTE', 'ALUMNO'] },
  { texto: 'Usuarios', ruta: '/usuarios', icono: 'bi-people', roles: ['ADMIN'] },
  { texto: 'Secciones', ruta: '/secciones', icono: 'bi-collection', roles: ['ADMIN'] },
  { texto: 'Cursos', ruta: '/cursos', icono: 'bi-journal-bookmark', roles: ['ADMIN'] },
  { texto: 'Asignaciones', ruta: '/asignaciones', icono: 'bi-person-workspace', roles: ['ADMIN'] },
  { texto: 'Matrículas', ruta: '/matriculas', icono: 'bi-card-checklist', roles: ['ADMIN'] },
  { texto: 'Mis cursos y notas', ruta: '/notas', icono: 'bi-journal-check', roles: ['DOCENTE'] },
  { texto: 'Mis cursos', ruta: '/mis-cursos', icono: 'bi-book', roles: ['ALUMNO'] },
  { texto: 'Mis notas', ruta: '/mis-notas', icono: 'bi-clipboard-data', roles: ['ALUMNO'] }
];

@Component({
  selector: 'app-sidebar',
  standalone: false,
  template: `
    <aside class="barra-lateral" [class.abierta]="abierto">
      <ul class="nav flex-column gap-1">
        @for (opcion of opciones(); track opcion.ruta) {
          <li class="nav-item">
            <a class="nav-link" [routerLink]="opcion.ruta" routerLinkActive="activo" (click)="navego.emit()">
              <i class="bi {{ opcion.icono }} me-2"></i>{{ opcion.texto }}
            </a>
          </li>
        }
      </ul>
    </aside>
    @if (abierto) {
      <div class="fondo-menu d-lg-none" (click)="navego.emit()"></div>
    }
  `
})
export class SidebarComponent {
  private auth = inject(AuthService);

  @Input() abierto = false;
  @Output() navego = new EventEmitter<void>();

  // el menu se arma segun el rol del usuario
  opciones = computed(() => {
    const rol = this.auth.usuario()?.rol;
    return MENU.filter((o) => rol && o.roles.includes(rol));
  });
}
