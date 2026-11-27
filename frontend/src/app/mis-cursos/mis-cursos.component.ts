import { Component, inject } from '@angular/core';
import { AlumnoService } from '../core/services/alumno.service';

@Component({
  selector: 'app-mis-cursos',
  standalone: false,
  template: `
    <div class="mb-3">
      <h3 class="titulo-pagina mb-0">Mis cursos</h3>
      <small class="text-muted">Cursos de las secciones en las que estás matriculado</small>
    </div>

    @if (cursos$ | async; as cursos) {
      <div class="row g-3">
        @for (c of cursos; track c.idCurso) {
          <div class="col-md-6 col-xl-4">
            <div class="tarjeta h-100">
              <div class="d-flex justify-content-between">
                <h5 class="mb-1"><i class="bi bi-book text-primary"></i> {{ c.nombre }}</h5>
                <span class="badge text-bg-primary align-self-start">{{ c.seccion?.nombreSeccion }}</span>
              </div>
              <small class="text-muted">Periodo {{ c.seccion?.periodoAcademico }}</small>
              <p class="small mt-2 mb-3">{{ c.descripcion }}</p>
              <a routerLink="/mis-notas" class="btn btn-sm btn-outline-primary">Ver mis notas</a>
            </div>
          </div>
        } @empty {
          <div class="col-12">
            <div class="tarjeta text-center text-muted">Todavía no estás matriculado en ninguna sección.</div>
          </div>
        }
      </div>
    }
  `
})
export class MisCursosComponent {
  private alumnoService = inject(AlumnoService);

  // con el async pipe la suscripcion se cancela sola al salir de la pagina
  cursos$ = this.alumnoService.misCursos();
}
