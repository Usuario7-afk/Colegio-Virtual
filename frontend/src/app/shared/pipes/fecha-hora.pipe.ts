import { formatDate } from '@angular/common';
import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';

// fecha con hora en formato de 12 horas, ej: 27/11/2026 03:45 p. m.
@Pipe({ name: 'fechaHora', standalone: false })
export class FechaHoraPipe implements PipeTransform {
  private locale = inject(LOCALE_ID);

  transform(valor: string | Date | null | undefined, soloFecha = false): string {
    if (!valor) {
      return '-';
    }
    const formato = soloFecha ? 'dd/MM/yyyy' : 'dd/MM/yyyy hh:mm a';
    return formatDate(valor, formato, this.locale);
  }
}
