import { Pipe, PipeTransform } from '@angular/core';

// muestra el promedio con 2 decimales o un texto si todavia no hay notas
@Pipe({ name: 'promedio', standalone: false })
export class PromedioPipe implements PipeTransform {
  transform(valor: number | null | undefined, sinNotas = 'Sin notas'): string {
    if (valor === null || valor === undefined) {
      return sinNotas;
    }
    return Number(valor).toFixed(2);
  }
}
