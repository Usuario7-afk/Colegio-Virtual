import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CursoFormComponent } from './curso-form/curso-form.component';
import { CursoListaComponent } from './curso-lista/curso-lista.component';

const routes: Routes = [
  { path: '', component: CursoListaComponent, title: 'Cursos' },
  { path: 'nuevo', component: CursoFormComponent, title: 'Nuevo curso' },
  { path: 'editar/:id', component: CursoFormComponent, title: 'Editar curso' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CursosRoutingModule {}
