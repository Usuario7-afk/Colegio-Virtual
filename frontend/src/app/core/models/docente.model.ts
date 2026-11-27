import { UsuarioBasico } from './usuario.model';

export interface Docente {
  idDocente: number;
  idUsuario: number;
  usuario: UsuarioBasico;
  especialidad: string;
  gradoAcademico: string;
  telefono: string;
}
