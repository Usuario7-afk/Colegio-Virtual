import { Alumno } from './alumno.model';
import { Seccion } from './seccion.model';

export interface Matricula {
  idMatricula?: number;
  idAlumno: number;
  alumno?: Alumno;
  idSeccion: number;
  seccion?: Seccion;
  fechaMatricula: string;
  estado?: number;
}
