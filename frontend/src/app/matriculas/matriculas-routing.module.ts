import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatriculaFormComponent } from './matricula-form/matricula-form.component';
import { MatriculaListaComponent } from './matricula-lista/matricula-lista.component';

const routes: Routes = [
  { path: '', component: MatriculaListaComponent, title: 'Matrículas' },
  { path: 'nuevo', component: MatriculaFormComponent, title: 'Nueva matrícula' },
  { path: 'editar/:id', component: MatriculaFormComponent, title: 'Editar matrícula' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MatriculasRoutingModule {}
