import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlumnosCursoComponent } from './alumnos-curso/alumnos-curso.component';
import { MisCursosDocenteComponent } from './mis-cursos-docente/mis-cursos-docente.component';
import { NotaFormComponent } from './nota-form/nota-form.component';
import { NotasCursoComponent } from './notas-curso/notas-curso.component';

const routes: Routes = [
  { path: '', component: MisCursosDocenteComponent, title: 'Mis cursos' },
  {
    path: 'curso/:idCurso',
    children: [
      { path: '', component: NotasCursoComponent, title: 'Notas del curso' },
      { path: 'alumnos', component: AlumnosCursoComponent, title: 'Alumnos del curso' },
      { path: 'nueva/:idAlumno', component: NotaFormComponent, title: 'Registrar nota' },
      { path: 'editar/:idNota', component: NotaFormComponent, title: 'Editar nota' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotasRoutingModule {}
