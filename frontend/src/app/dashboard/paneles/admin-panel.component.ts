import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Resumen } from '../../core/models/respuesta.model';
import { ReporteService } from '../../core/services/reporte.service';
import { SharedModule } from '../../shared/shared.module';

interface Indicador {
  titulo: string;
  clave: keyof Resumen;
  icono: string;
  ruta: string;
}

@Component({
  selector: 'app-admin-panel',
  imports: [SharedModule],
  template: `
    <div class="row g-3">
      @for (i of indicadores; track i.clave) {
        <div class="col-6 col-md-4 col-xl-3">
          <a [routerLink]="i.ruta" class="text-decoration-none">
            <div class="tarjeta tarjeta-resumen h-100">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <small class="text-muted">{{ i.titulo }}</small>
                  <h3 class="mb-0 fw-bold text-dark">{{ resumen()?.[i.clave] ?? '-' }}</h3>
                </div>
                <i class="bi {{ i.icono }} fs-1 text-primary opacity-75"></i>
              </div>
            </div>
          </a>
        </div>
      }
    </div>

    <div class="tarjeta mt-4">
      <h5 class="mb-3">Accesos rápidos</h5>
      <div class="d-flex flex-wrap gap-2">
        <a routerLink="/usuarios/nuevo" class="btn btn-outline-primary"><i class="bi bi-person-plus"></i> Nuevo usuario</a>
        <a routerLink="/cursos/nuevo" class="btn btn-outline-primary"><i class="bi bi-journal-plus"></i> Nuevo curso</a>
        <a routerLink="/asignaciones/nuevo" class="btn btn-outline-primary"><i class="bi bi-person-workspace"></i> Asignar curso</a>
        <a routerLink="/matriculas/nuevo" class="btn btn-outline-primary"><i class="bi bi-card-checklist"></i> Nueva matrícula</a>
      </div>
    </div>
  `
})
export class AdminPanelComponent implements OnInit {
  private reporteService = inject(ReporteService);
  private destroyRef = inject(DestroyRef);

  resumen = signal<Resumen | null>(null);

  indicadores: Indicador[] = [
    { titulo: 'Administradores', clave: 'administradores', icono: 'bi-shield-check', ruta: '/usuarios' },
    { titulo: 'Profesores', clave: 'docentes', icono: 'bi-person-video3', ruta: '/usuarios' },
    { titulo: 'Estudiantes', clave: 'alumnos', icono: 'bi-backpack', ruta: '/usuarios' },
    { titulo: 'Secciones', clave: 'secciones', icono: 'bi-collection', ruta: '/secciones' },
    { titulo: 'Cursos activos', clave: 'cursos', icono: 'bi-journal-bookmark', ruta: '/cursos' },
    { titulo: 'Asignaciones', clave: 'asignaciones', icono: 'bi-person-workspace', ruta: '/asignaciones' },
    { titulo: 'Matrículas', clave: 'matriculas', icono: 'bi-card-checklist', ruta: '/matriculas' }
  ];

  ngOnInit(): void {
    this.reporteService
      .resumen()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.resumen.set(datos), error: () => {} });
  }
}
