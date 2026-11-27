import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { CursoFormComponent } from './curso-form/curso-form.component';
import { CursoListaComponent } from './curso-lista/curso-lista.component';
import { CursosRoutingModule } from './cursos-routing.module';

@NgModule({
  declarations: [CursoListaComponent, CursoFormComponent],
  imports: [SharedModule, CursosRoutingModule]
})
export class CursosModule {}
