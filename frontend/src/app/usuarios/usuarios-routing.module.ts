import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioFormComponent } from './usuario-form/usuario-form.component';
import { UsuarioListaComponent } from './usuario-lista/usuario-lista.component';

const routes: Routes = [
  { path: '', component: UsuarioListaComponent, title: 'Usuarios' },
  { path: 'nuevo', component: UsuarioFormComponent, title: 'Nuevo usuario' },
  { path: 'editar/:id', component: UsuarioFormComponent, title: 'Editar usuario' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule {}
