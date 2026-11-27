import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Asignacion } from '../../core/models/asignacion.model';
import { DocenteService } from '../../core/services/docente.service';

@Component({
  selector: 'app-mis-cursos-docente',
  standalone: false,
  template: `
    <div class="mb-3">
      <h3 class="titulo-pagina mb-0">Mis cursos asignados</h3>
      <small class="text-muted">Selecciona un curso para ver a tus alumnos o registrar notas</small>
    </div>

    <div class="row g-3">
      @for (a of asignaciones(); track a.idAsignacion) {
        <div class="col-md-6 col-xl-4">
          <div class="tarjeta h-100 d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start">
              <h5 class="mb-1">{{ a.curso?.nombre }}</h5>
              <span class="badge text-bg-primary">{{ a.curso?.seccion?.nombreSeccion }}</span>
            </div>
            <small class="text-muted mb-2">Periodo {{ a.curso?.seccion?.periodoAcademico }}</small>
            <p class="small flex-grow-1">{{ a.curso?.descripcion }}</p>
            <small class="text-muted mb-3">Asignado el {{ a.fechaAsignacion | fechaHora }}</small>
            <div class="d-flex gap-2">
              <a [routerLink]="['curso', a.idCurso, 'alumnos']" class="btn btn-sm btn-outline-primary">
                <i class="bi bi-people"></i> Alumnos
              </a>
              <a [routerLink]="['curso', a.idCurso]" class="btn btn-sm btn-primary">
                <i class="bi bi-pencil-square"></i> Notas
              </a>
            </div>
          </div>
        </div>
      } @empty {
        <div class="col-12">
          <div class="tarjeta text-center text-muted">No tienes cursos asignados por el momento.</div>
        </div>
      }
    </div>
  `
})
export class MisCursosDocenteComponent implements OnInit {
  private docenteService = inject(DocenteService);
  private destroyRef = inject(DestroyRef);

  asignaciones = signal<Asignacion[]>([]);

  ngOnInit(): void {
    this.docenteService
      .misCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.asignaciones.set(datos), error: () => {} });
  }
}
