import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { SeccionFormComponent } from './seccion-form/seccion-form.component';
import { SeccionListaComponent } from './seccion-lista/seccion-lista.component';
import { SeccionesRoutingModule } from './secciones-routing.module';

@NgModule({
  declarations: [SeccionListaComponent, SeccionFormComponent],
  imports: [SharedModule, SeccionesRoutingModule]
})
export class SeccionesModule {}
