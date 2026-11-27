import { NombreRol, Rol } from './rol.model';

// usuario completo que se usa en el mantenimiento (incluye datos de docente o alumno)
export interface Usuario {
  idUsuario?: number;
  dni: string;
  nombre: string;
  apellido: string;
  email: string;
  password?: string;
  idRol: number;
  nombreRol?: NombreRol;
  estado?: number;
  fechaCreacion?: string;
  idDocente?: number | null;
  especialidad?: string | null;
  gradoAcademico?: string | null;
  idAlumno?: number | null;
  dniApoderado?: string | null;
  fechaNacimiento?: string | null;
  telefono?: string | null;
}

// usuario tal como viene dentro de docente o alumno
export interface UsuarioBasico {
  idUsuario: number;
  dni: string;
  nombre: string;
  apellido: string;
  email: string;
  estado: number;
  idRol: number;
  rol: Rol;
  fechaCreacion: string;
}
