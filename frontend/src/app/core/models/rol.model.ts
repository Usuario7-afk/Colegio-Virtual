export type NombreRol = 'ADMIN' | 'DOCENTE' | 'ALUMNO';

export interface Rol {
  idRol: number;
  nombreRol: NombreRol;
  descripcion: string;
}
