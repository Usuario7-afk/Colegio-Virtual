import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { UsuarioService } from '../../core/services/usuario.service';

// validador asincrono: pregunta al backend si el dni o correo ya esta registrado.
// el timer evita mandar una peticion por cada tecla
export function usuarioExisteValidator(
  servicio: UsuarioService,
  campo: 'dni' | 'email',
  idActual: () => number
): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const valor = String(control.value ?? '').trim();
    if (!valor) {
      return of(null);
    }
    return timer(400).pipe(
      switchMap(() => servicio.existeDato(campo, valor, idActual())),
      map((existe) => (existe ? { existe: true } : null)),
      catchError(() => of(null))
    );
  };
}
