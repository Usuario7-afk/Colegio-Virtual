import { NombreRol } from './rol.model';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UsuarioSesion {
  idUsuario: number;
  nombre: string;
  apellido: string;
  email: string;
  rol: NombreRol;
  expira: number;
}

export interface LoginResponse extends UsuarioSesion {
  token: string;
}

export interface TokenPayload {
  sub: string;
  id: number;
  rol: NombreRol;
  nombre: string;
  iat: number;
  exp: number;
}
