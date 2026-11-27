import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// solo deja pasar si hay token y no esta vencido
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  const expirado = auth.getToken() !== null;
  if (expirado) {
    auth.logout(true);
    return false;
  }
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
