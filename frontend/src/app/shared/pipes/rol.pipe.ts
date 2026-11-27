import { Pipe, PipeTransform } from '@angular/core';

const NOMBRES: Record<string, string> = {
  ADMIN: 'Administrador',
  DOCENTE: 'Profesor',
  ALUMNO: 'Estudiante'
};

@Pipe({ name: 'rol', standalone: false })
export class RolPipe implements PipeTransform {
  transform(rol: string | null | undefined): string {
    if (!rol) {
      return '';
    }
    return NOMBRES[rol] ?? rol;
  }
}
