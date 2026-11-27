import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { MatriculaFormComponent } from './matricula-form/matricula-form.component';
import { MatriculaListaComponent } from './matricula-lista/matricula-lista.component';
import { MatriculasRoutingModule } from './matriculas-routing.module';

@NgModule({
  declarations: [MatriculaListaComponent, MatriculaFormComponent],
  imports: [SharedModule, MatriculasRoutingModule]
})
export class MatriculasModule {}
