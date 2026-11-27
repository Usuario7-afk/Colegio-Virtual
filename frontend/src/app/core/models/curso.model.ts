import { Seccion } from './seccion.model';

export interface Curso {
  idCurso?: number;
  idSeccion: number;
  seccion?: Seccion;
  nombre: string;
  descripcion: string;
  estado?: number;
  fechaCreacion?: string;
}
