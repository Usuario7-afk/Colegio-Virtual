import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsignacionFormComponent } from './asignacion-form/asignacion-form.component';
import { AsignacionListaComponent } from './asignacion-lista/asignacion-lista.component';

const routes: Routes = [
  { path: '', component: AsignacionListaComponent, title: 'Asignaciones' },
  { path: 'nuevo', component: AsignacionFormComponent, title: 'Asignar curso' },
  { path: 'editar/:id', component: AsignacionFormComponent, title: 'Editar asignación' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsignacionesRoutingModule {}
