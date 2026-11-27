import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { MensajeService } from '../services/mensaje.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const mensajes = inject(MensajeService);

  const esLogin = req.url.includes('/auth/login');
  const token = auth.getToken();

  if (esLogin) {
    return next(req);
  }

  // si el token ya vencio ni se manda la peticion
  if (token && auth.tokenExpirado(token)) {
    mensajes.aviso('Tu sesión expiró, vuelve a iniciar sesión');
    auth.logout(true);
    return throwError(() => new HttpErrorResponse({ status: 401, error: { mensaje: 'Sesión expirada' } }));
  }

  // HttpHeaders es inmutable: set() devuelve una copia nueva con la cabecera agregada
  const peticion = token ? req.clone({ headers: req.headers.set('Authorization', `Bearer ${token}`) }) : req;

  return next(peticion).pipe(
    catchError((error: HttpErrorResponse) => {
      const texto = error.error?.mensaje;

      switch (error.status) {
        case 0:
          mensajes.error('No se pudo conectar con el servidor');
          break;
        case 401:
          mensajes.aviso(texto ?? 'Tu sesión expiró, vuelve a iniciar sesión');
          auth.logout(true);
          break;
        case 403:
          mensajes.error(texto ?? 'No tienes permiso para realizar esta acción');
          router.navigate(['/acceso-denegado']);
          break;
        case 400:
        case 404:
          mensajes.error(texto ?? 'Datos no válidos');
          break;
        default:
          mensajes.error(texto ?? 'Ocurrió un error en el servidor');
      }
      return throwError(() => error);
    })
  );
};
