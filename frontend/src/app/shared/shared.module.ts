import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AccesoDenegadoComponent } from './components/acceso-denegado/acceso-denegado.component';
import { CargandoComponent } from './components/cargando/cargando.component';
import { ConfirmModalComponent } from './components/confirm-modal/confirm-modal.component';
import { ErrorCampoComponent } from './components/error-campo/error-campo.component';
import { LayoutComponent } from './components/layout/layout.component';
import { MensajesComponent } from './components/mensajes/mensajes.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { NoEncontradoComponent } from './components/no-encontrado/no-encontrado.component';
import { PaginacionComponent } from './components/paginacion/paginacion.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ResaltarNotaDirective } from './directives/resaltar-nota.directive';
import { RolDirective } from './directives/rol.directive';
import { EstadoPipe } from './pipes/estado.pipe';
import { FechaHoraPipe } from './pipes/fecha-hora.pipe';
import { PromedioPipe } from './pipes/promedio.pipe';
import { RolPipe } from './pipes/rol.pipe';

const COMPONENTES = [
  LayoutComponent,
  NavbarComponent,
  SidebarComponent,
  ConfirmModalComponent,
  MensajesComponent,
  CargandoComponent,
  NoEncontradoComponent,
  AccesoDenegadoComponent,
  PaginacionComponent,
  ErrorCampoComponent
];

const PIPES = [EstadoPipe, RolPipe, PromedioPipe, FechaHoraPipe];

const DIRECTIVAS = [RolDirective, ResaltarNotaDirective];

@NgModule({
  declarations: [...COMPONENTES, ...PIPES, ...DIRECTIVAS],
  imports: [CommonModule, RouterModule],
  exports: [CommonModule, ReactiveFormsModule, RouterModule, ...COMPONENTES, ...PIPES, ...DIRECTIVAS]
})
export class SharedModule {}
