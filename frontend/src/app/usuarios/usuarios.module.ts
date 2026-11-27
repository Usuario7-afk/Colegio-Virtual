import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { UsuarioFormComponent } from './usuario-form/usuario-form.component';
import { UsuarioListaComponent } from './usuario-lista/usuario-lista.component';
import { UsuariosRoutingModule } from './usuarios-routing.module';

@NgModule({
  declarations: [UsuarioListaComponent, UsuarioFormComponent],
  imports: [SharedModule, UsuariosRoutingModule]
})
export class UsuariosModule {}
