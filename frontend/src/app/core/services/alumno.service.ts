import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Alumno } from '../models/alumno.model';
import { Curso } from '../models/curso.model';
import { CursoNotas } from '../models/nota.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class AlumnoService extends BaseService {
  protected recurso = 'alumno';

  listarAlumnos(): Observable<Alumno[]> {
    return this.http.get<Alumno[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  misCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(`${this.url}/miscursos`).pipe(catchError((e) => this.manejarError(e)));
  }

  misNotas(): Observable<CursoNotas[]> {
    return this.http
      .get<CursoNotas[]>(`${this.url}/misnotas`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
