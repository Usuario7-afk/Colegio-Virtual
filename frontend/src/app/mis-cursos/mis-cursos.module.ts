import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MisCursosRoutingModule } from './mis-cursos-routing.module';
import { MisCursosComponent } from './mis-cursos.component';

@NgModule({
  declarations: [MisCursosComponent],
  imports: [SharedModule, MisCursosRoutingModule]
})
export class MisCursosModule {}
