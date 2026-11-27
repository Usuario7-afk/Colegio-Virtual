import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'estado', standalone: false })
export class EstadoPipe implements PipeTransform {
  transform(valor: number | boolean | null | undefined): string {
    return valor === 1 || valor === true ? 'Activo' : 'Inactivo';
  }
}
