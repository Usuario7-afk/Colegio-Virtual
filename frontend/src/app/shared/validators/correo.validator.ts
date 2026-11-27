import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validators.email acepta correos sin dominio (ej: juan@colegio), por eso uno propio
export function correoValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (!valor) {
      return null;
    }
    const patron = /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/;
    return patron.test(String(valor).trim()) ? null : { correo: true };
  };
}
