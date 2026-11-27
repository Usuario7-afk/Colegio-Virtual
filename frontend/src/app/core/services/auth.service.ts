import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, TokenPayload, UsuarioSesion } from '../models/auth.model';
import { ErrorApi } from '../models/respuesta.model';
import { NombreRol } from '../models/rol.model';

const CLAVE_TOKEN = 'token';
const CLAVE_USUARIO = 'usuario';

const INICIO_POR_ROL: Record<NombreRol, string> = {
  ADMIN: '/dashboard',
  DOCENTE: '/notas',
  ALUMNO: '/mis-notas'
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private temporizador?: ReturnType<typeof setTimeout>;

  private usuarioActual = signal<UsuarioSesion | null>(this.leerUsuario());
  usuario = this.usuarioActual.asReadonly();
  nombreCompleto = computed(() => {
    const u = this.usuarioActual();
    return u ? `${u.nombre} ${u.apellido}` : '';
  });

  constructor() {
    if (this.isLoggedIn()) {
      this.programarCierre();
    } else {
      this.limpiarSesion();
    }
  }

  login(datos: LoginRequest): Observable<LoginResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' });
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, datos, { headers }).pipe(
      tap((resp) => this.guardarSesion(resp)),
      catchError((error) => {
        const mensaje =
          error.status === 0
            ? 'No se pudo conectar con el servidor'
            : (error.error?.mensaje ?? 'No se pudo iniciar sesión');
        return throwError(() => new ErrorApi(error.status, mensaje));
      })
    );
  }

  logout(expirado = false): void {
    this.limpiarSesion();
    const queryParams = expirado ? { expirado: 1 } : {};
    this.router.navigate(['/login'], { queryParams });
  }

  getToken(): string | null {
    return localStorage.getItem(CLAVE_TOKEN);
  }

  getUsuario(): UsuarioSesion | null {
    return this.usuarioActual();
  }

  getRol(): NombreRol | null {
    return this.usuarioActual()?.rol ?? null;
  }

  tieneRol(roles: NombreRol[]): boolean {
    const rol = this.getRol();
    return rol !== null && roles.includes(rol);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return token !== null && this.usuarioActual() !== null && !this.tokenExpirado(token);
  }

  rutaInicio(): string {
    const rol = this.getRol();
    return rol ? INICIO_POR_ROL[rol] : '/login';
  }

  // lee el campo exp del payload del token (viene en segundos)
  tokenExpirado(token: string): boolean {
    const payload = this.leerPayload(token);
    if (!payload) {
      return true;
    }
    return payload.exp * 1000 <= Date.now();
  }

  private leerPayload(token: string): TokenPayload | null {
    try {
      const parte = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const bytes = Uint8Array.from(atob(parte), (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes)) as TokenPayload;
    } catch {
      return null;
    }
  }

  private guardarSesion(resp: LoginResponse): void {
    const { token, ...usuario } = resp;
    localStorage.setItem(CLAVE_TOKEN, token);
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    this.usuarioActual.set(usuario);
    this.programarCierre();
  }

  private limpiarSesion(): void {
    clearTimeout(this.temporizador);
    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_USUARIO);
    this.usuarioActual.set(null);
  }

  // cierra la sesion sola cuando se vence el token
  private programarCierre(): void {
    clearTimeout(this.temporizador);
    const token = this.getToken();
    const payload = token ? this.leerPayload(token) : null;
    if (!payload) {
      return;
    }
    const restante = payload.exp * 1000 - Date.now();
    this.temporizador = setTimeout(() => this.logout(true), Math.max(restante, 0));
  }

  private leerUsuario(): UsuarioSesion | null {
    const datos = localStorage.getItem(CLAVE_USUARIO);
    return datos ? (JSON.parse(datos) as UsuarioSesion) : null;
  }
}
