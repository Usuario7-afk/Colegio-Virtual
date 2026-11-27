import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AlumnosCursoComponent } from './alumnos-curso/alumnos-curso.component';
import { MisCursosDocenteComponent } from './mis-cursos-docente/mis-cursos-docente.component';
import { NotaFormComponent } from './nota-form/nota-form.component';
import { NotasCursoComponent } from './notas-curso/notas-curso.component';
import { NotasRoutingModule } from './notas-routing.module';

@NgModule({
  declarations: [MisCursosDocenteComponent, NotasCursoComponent, AlumnosCursoComponent, NotaFormComponent],
  imports: [SharedModule, NotasRoutingModule]
})
export class NotasModule {}
