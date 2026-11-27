export interface Nota {
  idNota?: number;
  idCurso: number;
  idAlumno: number;
  nombreEvaluacion: string;
  calificacion: number;
  ponderacion: number;
  fechaRegistro?: string;
}

export interface NotaAlumno {
  idAlumno: number;
  dni: string;
  alumno: string;
  notas: Nota[];
  sumaPonderacion: number;
  promedio: number | null;
}

export interface CursoNotas {
  idCurso: number;
  curso: string;
  seccion: string;
  docente: string;
  notas: Nota[];
  promedio: number | null;
}
