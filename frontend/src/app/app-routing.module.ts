import { NgModule, inject } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { loginGuard } from './core/guards/login.guard';
import { roleChildGuard, roleMatchGuard } from './core/guards/role.guard';
import { AuthService } from './core/services/auth.service';
import { AccesoDenegadoComponent } from './shared/components/acceso-denegado/acceso-denegado.component';
import { LayoutComponent } from './shared/components/layout/layout.component';
import { NoEncontradoComponent } from './shared/components/no-encontrado/no-encontrado.component';

const routes: Routes = [
  {
    path: 'login',
    canActivate: [loginGuard],
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule)
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    canActivateChild: [roleChildGuard],
    children: [
      // cada rol tiene su propia pagina de inicio
      { path: '', pathMatch: 'full', redirectTo: () => inject(AuthService).rutaInicio() },
      {
        path: 'dashboard',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN', 'DOCENTE', 'ALUMNO'] },
        loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      {
        path: 'usuarios',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN'] },
        loadChildren: () => import('./usuarios/usuarios.module').then((m) => m.UsuariosModule)
      },
      {
        path: 'cursos',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN'] },
        loadChildren: () => import('./cursos/cursos.module').then((m) => m.CursosModule)
      },
      {
        path: 'secciones',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN'] },
        loadChildren: () => import('./secciones/secciones.module').then((m) => m.SeccionesModule)
      },
      {
        path: 'matriculas',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN'] },
        loadChildren: () => import('./matriculas/matriculas.module').then((m) => m.MatriculasModule)
      },
      {
        path: 'asignaciones',
        canMatch: [roleMatchGuard],
        data: { roles: ['ADMIN'] },
        loadChildren: () => import('./asignaciones/asignaciones.module').then((m) => m.AsignacionesModule)
      },
      {
        path: 'notas',
        canMatch: [roleMatchGuard],
        data: { roles: ['DOCENTE'] },
        loadChildren: () => import('./notas/notas.module').then((m) => m.NotasModule)
      },
      {
        path: 'mis-cursos',
        canMatch: [roleMatchGuard],
        data: { roles: ['ALUMNO'] },
        loadChildren: () => import('./mis-cursos/mis-cursos.module').then((m) => m.MisCursosModule)
      },
      {
        path: 'mis-notas',
        canMatch: [roleMatchGuard],
        data: { roles: ['ALUMNO'] },
        loadChildren: () => import('./mis-notas/mis-notas.module').then((m) => m.MisNotasModule)
      },
      { path: 'acceso-denegado', component: AccesoDenegadoComponent, title: 'Acceso denegado' }
    ]
  },
  { path: '**', component: NoEncontradoComponent, title: 'Página no encontrada' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
