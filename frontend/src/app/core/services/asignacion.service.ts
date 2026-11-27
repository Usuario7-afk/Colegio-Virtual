import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Asignacion } from '../models/asignacion.model';
import { Respuesta } from '../models/respuesta.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class AsignacionService extends BaseService {
  protected recurso = 'asignacion';

  listarAsignaciones(): Observable<Asignacion[]> {
    return this.http.get<Asignacion[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  unaAsignacion(id: number): Observable<Asignacion> {
    return this.http
      .get<Asignacion>(`${this.url}/unaasignacion/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  registrarAsignacion(asignacion: Asignacion): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, asignacion)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarAsignacion(id: number, asignacion: Asignacion): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, asignacion)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarAsignacion(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
