import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Alumno } from '../../core/models/alumno.model';
import { Asignacion } from '../../core/models/asignacion.model';
import { DocenteService } from '../../core/services/docente.service';

@Component({
  selector: 'app-alumnos-curso',
  standalone: false,
  template: `
    <div class="mb-3">
      <h3 class="titulo-pagina mb-0">Alumnos de {{ curso()?.curso?.nombre }}</h3>
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb small mb-0">
          <li class="breadcrumb-item"><a routerLink="/notas">Mis cursos</a></li>
          <li class="breadcrumb-item active">Alumnos ({{ curso()?.curso?.seccion?.nombreSeccion }})</li>
        </ol>
      </nav>
    </div>

    <div class="tarjeta">
      <div class="d-flex flex-wrap justify-content-between gap-2 mb-3">
        <input type="text" class="form-control" style="max-width: 320px" placeholder="Buscar alumno o DNI"
          [value]="filtro()" (input)="filtro.set($any($event.target).value)" />
        <a [routerLink]="['/notas/curso', idCurso]" class="btn btn-primary"><i class="bi bi-pencil-square"></i> Ir a notas</a>
      </div>
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead>
            <tr><th>N.º</th><th>DNI</th><th>Apellidos y nombres</th><th>Correo</th><th>Teléfono</th><th>Fecha de nacimiento</th></tr>
          </thead>
          <tbody>
            @for (a of filtrados(); track a.idAlumno; let i = $index) {
              <tr>
                <td>{{ i + 1 }}</td>
                <td>{{ a.usuario.dni }}</td>
                <td>{{ a.usuario.apellido }}, {{ a.usuario.nombre }}</td>
                <td>{{ a.usuario.email }}</td>
                <td>{{ a.telefono }}</td>
                <td>{{ a.fechaNacimiento | fechaHora: true }}</td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="text-center text-muted py-4">No hay alumnos matriculados en esta sección.</td></tr>
            }
          </tbody>
        </table>
      </div>
      <small class="text-muted">Total: {{ alumnos().length }} alumno(s)</small>
    </div>
  `
})
export class AlumnosCursoComponent implements OnInit {
  private docenteService = inject(DocenteService);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  idCurso = Number(this.route.snapshot.paramMap.get('idCurso'));
  alumnos = signal<Alumno[]>([]);
  curso = signal<Asignacion | null>(null);
  filtro = signal('');

  filtrados = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.alumnos().filter(
      (a) => !texto || `${a.usuario.apellido} ${a.usuario.nombre}`.toLowerCase().includes(texto) || a.usuario.dni.includes(texto)
    );
  });

  ngOnInit(): void {
    this.docenteService
      .misCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (lista) => this.curso.set(lista.find((a) => a.idCurso === this.idCurso) ?? null), error: () => {} });

    this.docenteService
      .alumnosCurso(this.idCurso)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.alumnos.set(datos), error: () => {} });
  }
}
