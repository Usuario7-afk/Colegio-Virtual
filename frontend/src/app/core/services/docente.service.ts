import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Alumno } from '../models/alumno.model';
import { Asignacion } from '../models/asignacion.model';
import { Docente } from '../models/docente.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class DocenteService extends BaseService {
  protected recurso = 'docente';

  listarDocentes(): Observable<Docente[]> {
    return this.http.get<Docente[]>(`${this.url}/listar`).pipe(catchError((e) => this.manejarError(e)));
  }

  misCursos(): Observable<Asignacion[]> {
    return this.http
      .get<Asignacion[]>(`${this.url}/miscursos`)
      .pipe(catchError((e) => this.manejarError(e)));
  }

  alumnosCurso(idCurso: number): Observable<Alumno[]> {
    return this.http
      .get<Alumno[]>(`${this.url}/curso/${idCurso}/alumnos`)
      .pipe(catchError((e) => this.manejarError(e)));
  }
}
