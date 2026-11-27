import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MisNotasRoutingModule } from './mis-notas-routing.module';
import { MisNotasComponent } from './mis-notas.component';

@NgModule({
  declarations: [MisNotasComponent],
  imports: [SharedModule, MisNotasRoutingModule]
})
export class MisNotasModule {}
