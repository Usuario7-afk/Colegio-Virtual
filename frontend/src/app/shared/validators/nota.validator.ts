import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function calificacionValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (valor === null || valor === undefined || valor === '') {
      return null;
    }
    const numero = Number(valor);
    return numero >= 0 && numero <= 20 ? null : { calificacion: true };
  };
}

// validador para el FormArray: la suma de pesos de todas las filas no puede pasar lo disponible
export function sumaPonderacionValidator(disponible: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const filas = (control.value ?? []) as { ponderacion: number | null }[];
    const suma = filas.reduce((total, f) => total + Number(f.ponderacion ?? 0), 0);
    const maximo = disponible();
    return suma <= maximo ? null : { sumaPonderacion: { suma, maximo } };
  };
}

// disponible = lo que falta para llegar a 100 con las otras notas del alumno
export function ponderacionValidator(disponible: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (valor === null || valor === undefined || valor === '') {
      return null;
    }
    const numero = Number(valor);
    if (numero <= 0) {
      return { ponderacionMinima: true };
    }
    const maximo = disponible();
    return numero <= maximo ? null : { ponderacionMaxima: { maximo } };
  };
}
