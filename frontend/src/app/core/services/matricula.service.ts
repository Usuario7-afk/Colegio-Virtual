import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Matricula } from '../models/matricula.model';
import { Respuesta } from '../models/respuesta.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class MatriculaService extends BaseService {
  protected recurso = 'matricula';

  listarMatriculas(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  unaMatricula(id: number): Observable<Matricula> {
    return this.http
      .get<Matricula>(`${this.url}/unamatricula/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  registrarMatricula(matricula: Matricula): Observable<Respuesta> {
    return this.http
      .post<Respuesta>(`${this.url}/registrar`, matricula)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  actualizarMatricula(id: number, matricula: Matricula): Observable<Respuesta> {
    return this.http
      .put<Respuesta>(`${this.url}/actualizar/${id}`, matricula)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  eliminarMatricula(id: number): Observable<Respuesta> {
    return this.http
      .delete<Respuesta>(`${this.url}/eliminar/${id}`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
