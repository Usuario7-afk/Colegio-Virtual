import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AsignacionFormComponent } from './asignacion-form/asignacion-form.component';
import { AsignacionListaComponent } from './asignacion-lista/asignacion-lista.component';
import { AsignacionesRoutingModule } from './asignaciones-routing.module';

@NgModule({
  declarations: [AsignacionListaComponent, AsignacionFormComponent],
  imports: [SharedModule, AsignacionesRoutingModule]
})
export class AsignacionesModule {}
