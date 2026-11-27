import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Nota, NotaAlumno } from '../models/nota.model';
import { Respuesta } from '../models/respuesta.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class NotaService extends BaseService {
  protected recurso = 'nota';
  static readonly MAXIMO_NOTAS = 3;

  listarNotasCurso(idCurso: number): Observable<NotaAlumno[]> {
    return this.http
      .get<NotaAlumno[]>(`${this.url}/curso/${idCurso}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  unaNota(id: number): Observable<Nota> {
    return this.http.get<Nota>(`${this.url}/unanota/${id}`).pipe(catchError((e) => this.manejarError(e)));
  }

  registrarNota(nota: Nota): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, nota)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarNota(id: number, nota: Nota): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, nota)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarNota(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
