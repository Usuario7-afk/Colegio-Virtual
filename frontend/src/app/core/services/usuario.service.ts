import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map } from 'rxjs';
import { Respuesta } from '../models/respuesta.model';
import { Rol } from '../models/rol.model';
import { Usuario } from '../models/usuario.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class UsuarioService extends BaseService {
  protected recurso = 'usuario';

  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  unUsuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.url}/unusuario/${id}`).pipe(catchError((e) => this.manejarError(e)));
  }

  // consulta si el dni o el correo ya los tiene otro usuario
  existeDato(campo: 'dni' | 'email', valor: string, idUsuario: number): Observable<boolean> {
    const params = new HttpParams().set('campo', campo).set('valor', valor).set('id', idUsuario);
    return this.http.get<{ existe: boolean }>(`${this.url}/existe`, { params }).pipe(
      map((resp) => resp.existe),
      catchError((e) => this.manejarError(e))
    );
  }

  listarRoles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(`${this.url}/roles`).pipe(catchError((e) => this.manejarError(e)));
  }

  registrarUsuario(usuario: Usuario): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, usuario)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarUsuario(id: number, usuario: Usuario): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, usuario)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarUsuario(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
