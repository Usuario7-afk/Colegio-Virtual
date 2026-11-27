import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MisNotasComponent } from './mis-notas.component';

const routes: Routes = [{ path: '', component: MisNotasComponent, title: 'Mis notas' }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MisNotasRoutingModule {}
