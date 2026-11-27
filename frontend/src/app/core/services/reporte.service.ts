import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Resumen } from '../models/respuesta.model';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class ReporteService extends BaseService {
  protected recurso = 'reporte';

  resumen(): Observable<Resumen> {
    return this.http.get<Resumen>(`${this.url}/resumen`).pipe(catchError((e) => this.manejarError(e)));
  }
}
