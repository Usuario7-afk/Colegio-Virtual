import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Asignacion } from '../../core/models/asignacion.model';
import { DocenteService } from '../../core/services/docente.service';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-docente-panel',
  imports: [SharedModule],
  template: `
    <div class="row g-3 mb-3">
      <div class="col-md-4">
        <div class="tarjeta tarjeta-resumen">
          <small class="text-muted">Cursos asignados</small>
          <h3 class="fw-bold mb-0">{{ cursos().length }}</h3>
        </div>
      </div>
    </div>

    <div class="tarjeta">
      <h5 class="mb-3">Mis cursos</h5>
      @if (cursos().length === 0) {
        <p class="text-muted mb-0">Todavía no tienes cursos asignados.</p>
      }
      <div class="list-group">
        @for (a of cursos(); track a.idAsignacion) {
          <a [routerLink]="['/notas/curso', a.idCurso]" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
            <div>
              <div class="fw-semibold">{{ a.curso?.nombre }}</div>
              <small class="text-muted">{{ a.curso?.seccion?.nombreSeccion }} - {{ a.curso?.seccion?.periodoAcademico }}</small>
            </div>
            <span class="btn btn-sm btn-primary"><i class="bi bi-pencil-square"></i> Notas</span>
          </a>
        }
      </div>
    </div>
  `
})
export class DocentePanelComponent implements OnInit {
  private docenteService = inject(DocenteService);
  private destroyRef = inject(DestroyRef);

  cursos = signal<Asignacion[]>([]);

  ngOnInit(): void {
    this.docenteService
      .misCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.cursos.set(datos), error: () => {} });
  }
}
