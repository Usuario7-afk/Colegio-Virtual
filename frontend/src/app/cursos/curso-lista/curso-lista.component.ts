import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Curso } from '../../core/models/curso.model';
import { CursoService } from '../../core/services/curso.service';
import { MensajeService } from '../../core/services/mensaje.service';

@Component({
  selector: 'app-curso-lista',
  standalone: false,
  templateUrl: './curso-lista.component.html'
})
export class CursoListaComponent implements OnInit {
  private cursoService = inject(CursoService);
  private mensajes = inject(MensajeService);
  private destroyRef = inject(DestroyRef);

  readonly porPagina = 5;
  cursos = signal<Curso[]>([]);
  filtro = signal('');
  soloActivos = signal(false);
  pagina = signal(1);
  aEliminar = signal<Curso | null>(null);

  filtrados = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.cursos().filter((c) => {
      const coincide =
        !texto ||
        c.nombre.toLowerCase().includes(texto) ||
        (c.seccion?.nombreSeccion ?? '').toLowerCase().includes(texto);
      return coincide && (!this.soloActivos() || c.estado === 1);
    });
  });

  paginados = computed(() => {
    const inicio = (this.pagina() - 1) * this.porPagina;
    return this.filtrados().slice(inicio, inicio + this.porPagina);
  });

  ngOnInit(): void {
    this.listarCursos();
  }

  listarCursos(): void {
    this.cursoService
      .listarCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.cursos.set(datos), error: () => {} });
  }

  buscar(texto: string): void {
    this.filtro.set(texto);
    this.pagina.set(1);
  }

  cambiarActivos(valor: boolean): void {
    this.soloActivos.set(valor);
    this.pagina.set(1);
  }

  eliminarCurso(): void {
    const curso = this.aEliminar();
    if (!curso?.idCurso) {
      return;
    }
    this.cursoService.eliminarCurso(curso.idCurso).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarCursos();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
