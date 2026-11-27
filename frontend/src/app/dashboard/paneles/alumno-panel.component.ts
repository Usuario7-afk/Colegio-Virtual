import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CursoNotas } from '../../core/models/nota.model';
import { AlumnoService } from '../../core/services/alumno.service';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-alumno-panel',
  imports: [SharedModule],
  template: `
    <div class="row g-3 mb-3">
      <div class="col-6 col-md-4">
        <div class="tarjeta tarjeta-resumen">
          <small class="text-muted">Cursos matriculados</small>
          <h3 class="fw-bold mb-0">{{ cursos().length }}</h3>
        </div>
      </div>
      <div class="col-6 col-md-4">
        <div class="tarjeta tarjeta-resumen">
          <small class="text-muted">Promedio general</small>
          <h3 class="fw-bold mb-0" [appResaltarNota]="promedioGeneral()">{{ promedioGeneral() | promedio: '-' }}</h3>
        </div>
      </div>
    </div>

    <div class="tarjeta">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="mb-0">Resumen de mis cursos</h5>
        <a routerLink="/mis-notas" class="btn btn-sm btn-outline-primary">Ver detalle</a>
      </div>
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead>
            <tr><th>Curso</th><th>Profesor</th><th class="text-center">Promedio</th></tr>
          </thead>
          <tbody>
            @for (c of cursos(); track c.idCurso) {
              <tr>
                <td>{{ c.curso }}</td>
                <td>{{ c.docente }}</td>
                <td class="text-center" [appResaltarNota]="c.promedio">{{ c.promedio | promedio }}</td>
              </tr>
            } @empty {
              <tr><td colspan="3" class="text-center text-muted">No estás matriculado en ningún curso.</td></tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AlumnoPanelComponent implements OnInit {
  private alumnoService = inject(AlumnoService);
  private destroyRef = inject(DestroyRef);

  cursos = signal<CursoNotas[]>([]);

  // promedio simple de los cursos que ya tienen nota
  promedioGeneral = computed(() => {
    const conNota = this.cursos().filter((c) => c.promedio !== null);
    if (conNota.length === 0) {
      return null;
    }
    const suma = conNota.reduce((total, c) => total + Number(c.promedio), 0);
    return suma / conNota.length;
  });

  ngOnInit(): void {
    this.alumnoService
      .misNotas()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.cursos.set(datos), error: () => {} });
  }
}
