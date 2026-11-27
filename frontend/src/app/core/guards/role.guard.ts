import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, CanMatchFn, Data, Router, UrlTree } from '@angular/router';
import { NombreRol } from '../models/rol.model';
import { AuthService } from '../services/auth.service';

function validarRol(data: Data | undefined, url: string): boolean | UrlTree {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: url } });
  }

  const roles = (data?.['roles'] ?? []) as NombreRol[];
  if (roles.length === 0 || auth.tieneRol(roles)) {
    return true;
  }
  return router.createUrlTree(['/acceso-denegado'], { queryParams: { ruta: url } });
}

// para rutas ya cargadas
export const roleGuard: CanActivateFn = (route, state) => validarRol(route.data, state.url);

export const roleChildGuard: CanActivateChildFn = (route, state) => validarRol(route.data, state.url);

// para rutas lazy: si no tiene el rol ni siquiera se descarga el modulo
export const roleMatchGuard: CanMatchFn = (route, segments) =>
  validarRol(route.data, '/' + segments.map((s) => s.path).join('/'));
