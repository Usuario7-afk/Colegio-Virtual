import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

// muestra debajo del input el primer error del control
// Eager porque el control es el mismo objeto y solo cambia su estado interno
@Component({
  selector: 'app-error-campo',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (control?.pending) {
      <div class="text-muted small mt-1"><span class="spinner-border spinner-border-sm me-1"></span>Verificando...</div>
    } @else if (control && control.invalid && (control.touched || control.dirty)) {
      <div class="text-danger small mt-1">{{ mensaje }}</div>
    }
  `
})
export class ErrorCampoComponent {
  @Input() control: AbstractControl | null = null;
  @Input() nombre = 'Este campo';
  @Input() mensajePatron = 'El formato no es válido';

  get mensaje(): string {
    const e = this.control?.errors;
    if (!e) {
      return '';
    }
    const femenino = this.nombre.startsWith('La ');
    if (e['required']) return `${this.nombre} es ${femenino ? 'obligatoria' : 'obligatorio'}`;
    if (e['existe']) return `${this.nombre} ya está ${femenino ? 'registrada' : 'registrado'}`;
    if (e['dni']) return 'Debe tener exactamente 8 dígitos';
    if (e['correo'] || e['email']) return 'Ingrese un correo válido (ej: nombre@colegio.edu.pe)';
    if (e['calificacion']) return 'La calificación debe estar entre 0 y 20';
    if (e['ponderacionMinima']) return 'La ponderación debe ser mayor a 0';
    if (e['ponderacionMaxima']) return `La ponderación no puede pasar de ${e['ponderacionMaxima'].maximo} (suma máxima 100)`;
    if (e['pattern']) return this.mensajePatron;
    if (e['minlength']) return `Debe tener al menos ${e['minlength'].requiredLength} caracteres`;
    if (e['maxlength']) return `Máximo ${e['maxlength'].requiredLength} caracteres`;
    if (e['min']) return `El valor mínimo es ${e['min'].min}`;
    if (e['max']) return `El valor máximo es ${e['max'].max}`;
    return 'Valor no válido';
  }
}
