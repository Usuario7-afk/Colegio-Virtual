import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Curso } from '../models/curso.model';
import { Respuesta } from '../models/respuesta.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class CursoService extends BaseService {
  protected recurso = 'curso';

  listarCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  unCurso(id: number): Observable<Curso> {
    return this.http.get<Curso>(`${this.url}/uncurso/${id}`).pipe(catchError((e) => this.manejarError(e)));
  }

  registrarCurso(curso: Curso): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, curso)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarCurso(id: number, curso: Curso): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, curso)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarCurso(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
