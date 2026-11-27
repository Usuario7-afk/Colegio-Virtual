import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SeccionFormComponent } from './seccion-form/seccion-form.component';
import { SeccionListaComponent } from './seccion-lista/seccion-lista.component';

const routes: Routes = [
  { path: '', component: SeccionListaComponent, title: 'Secciones' },
  { path: 'nuevo', component: SeccionFormComponent, title: 'Nueva sección' },
  { path: 'editar/:id', component: SeccionFormComponent, title: 'Editar sección' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SeccionesRoutingModule {}
