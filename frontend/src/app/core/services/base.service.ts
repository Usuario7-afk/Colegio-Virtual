import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ErrorApi } from '../models/respuesta.model';

export abstract class BaseService {
  protected http = inject(HttpClient);
  protected abstract recurso: string;

  protected get url(): string {
    return `${environment.apiUrl}/${this.recurso}`;
  }

  // convierte el error http en un ErrorApi con el mensaje que manda el backend
  protected manejarError(error: HttpErrorResponse): Observable<never> {
    // error del lado del cliente (red, navegador) o respuesta con error del backend
    const mensaje =
      error.error instanceof ErrorEvent
        ? `Error de conexión: ${error.error.message}`
        : (error.error?.mensaje ?? 'Ocurrió un error inesperado');
    return throwError(() => new ErrorApi(error.status, mensaje));
  }
}
