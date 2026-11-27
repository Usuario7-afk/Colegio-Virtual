export interface Respuesta {
  mensaje: string;
}

export interface Resumen {
  administradores: number;
  docentes: number;
  alumnos: number;
  cursos: number;
  secciones: number;
  matriculas: number;
  asignaciones: number;
}

export class ErrorApi extends Error {
  constructor(
    public estado: number,
    mensaje: string
  ) {
    super(mensaje);
  }
}
