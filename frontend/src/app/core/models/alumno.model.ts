import { UsuarioBasico } from './usuario.model';

export interface Alumno {
  idAlumno: number;
  idUsuario: number;
  usuario: UsuarioBasico;
  dniApoderado: string;
  telefono: string;
  fechaNacimiento: string;
}
