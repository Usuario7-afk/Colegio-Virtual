import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <app-cargando></app-cargando>
    <app-mensajes></app-mensajes>
    <router-outlet></router-outlet>
  `
})
export class App {}
