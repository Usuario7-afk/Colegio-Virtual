import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-layout',
  standalone: false,
  template: `
    <app-navbar (alternarMenu)="menuAbierto.set(!menuAbierto())"></app-navbar>
    <div class="contenedor-app">
      <app-sidebar [abierto]="menuAbierto()" (navego)="menuAbierto.set(false)"></app-sidebar>
      <main class="contenido">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class LayoutComponent {
  menuAbierto = signal(false);
}
