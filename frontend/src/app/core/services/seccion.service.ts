import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Respuesta } from '../models/respuesta.model';
import { Seccion } from '../models/seccion.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class SeccionService extends BaseService {
  protected recurso = 'seccion';

  listarSecciones(): Observable<Seccion[]> {
    return this.http.get<Seccion[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  unaSeccion(id: number): Observable<Seccion> {
    return this.http
      .get<Seccion>(`${this.url}/unaseccion/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  registrarSeccion(seccion: Seccion): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, seccion)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarSeccion(id: number, seccion: Seccion): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, seccion)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarSeccion(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
