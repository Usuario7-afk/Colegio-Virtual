import { Curso } from './curso.model';
import { Docente } from './docente.model';

export interface Asignacion {
  idAsignacion?: number;
  idDocente: number;
  docente?: Docente;
  idCurso: number;
  curso?: Curso;
  estado?: number;
  fechaAsignacion?: string;
}
