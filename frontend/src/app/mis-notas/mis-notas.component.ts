import { Component, inject } from '@angular/core';
import { AlumnoService } from '../core/services/alumno.service';

@Component({
  selector: 'app-mis-notas',
  standalone: false,
  template: `
    <div class="mb-3">
      <h3 class="titulo-pagina mb-0">Mis notas</h3>
      <small class="text-muted">Notas en rojo: desaprobado (menor a 11). Notas en azul: aprobado.</small>
    </div>

    @if (notas$ | async; as cursos) {
      @for (c of cursos; track c.idCurso) {
        <div class="tarjeta mb-3">
          <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
            <div>
              <h5 class="mb-0">{{ c.curso }}</h5>
              <small class="text-muted">{{ c.seccion }} · Prof. {{ c.docente }}</small>
            </div>
            <div class="text-end">
              <small class="text-muted d-block">Promedio</small>
              <span class="fs-4" [appResaltarNota]="c.promedio">{{ c.promedio | promedio }}</span>
            </div>
          </div>
          <div class="table-responsive">
            <table class="table table-sm mb-0 align-middle">
              <thead>
                <tr><th>Evaluación</th><th class="text-center">Ponderación</th><th class="text-center">Calificación</th><th>Registrada</th></tr>
              </thead>
              <tbody>
                @for (n of c.notas; track n.idNota) {
                  <tr>
                    <td>{{ n.nombreEvaluacion }}</td>
                    <td class="text-center">{{ n.ponderacion | number: '1.0-2' }}%</td>
                    <td class="text-center" [appResaltarNota]="n.calificacion">{{ n.calificacion | number: '1.0-2' }}</td>
                    <td class="text-nowrap small">{{ n.fechaRegistro | date: 'dd/MM/yyyy hh:mm a' }}</td>
                  </tr>
                } @empty {
                  <tr><td colspan="4" class="text-muted text-center">Aún no hay notas registradas en este curso.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      } @empty {
        <div class="tarjeta text-center text-muted">No estás matriculado en ningún curso.</div>
      }
    }
  `
})
export class MisNotasComponent {
  private alumnoService = inject(AlumnoService);
  notas$ = this.alumnoService.misNotas();
}
