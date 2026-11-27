import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Matricula } from '../../core/models/matricula.model';
import { MatriculaService } from '../../core/services/matricula.service';
import { MensajeService } from '../../core/services/mensaje.service';

@Component({
  selector: 'app-matricula-lista',
  standalone: false,
  templateUrl: './matricula-lista.component.html'
})
export class MatriculaListaComponent implements OnInit {
  private matriculaService = inject(MatriculaService);
  private mensajes = inject(MensajeService);
  private destroyRef = inject(DestroyRef);

  readonly porPagina = 8;
  matriculas = signal<Matricula[]>([]);
  filtro = signal('');
  pagina = signal(1);
  aEliminar = signal<Matricula | null>(null);

  filtradas = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.matriculas().filter((m) => {
      const alumno = `${m.alumno?.usuario.nombre} ${m.alumno?.usuario.apellido} ${m.alumno?.usuario.dni}`;
      return !texto || alumno.toLowerCase().includes(texto) || (m.seccion?.nombreSeccion ?? '').toLowerCase().includes(texto);
    });
  });

  paginadas = computed(() => {
    const inicio = (this.pagina() - 1) * this.porPagina;
    return this.filtradas().slice(inicio, inicio + this.porPagina);
  });

  ngOnInit(): void {
    this.listarMatriculas();
  }

  listarMatriculas(): void {
    this.matriculaService
      .listarMatriculas()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.matriculas.set(datos), error: () => {} });
  }

  buscar(texto: string): void {
    this.filtro.set(texto);
    this.pagina.set(1);
  }

  eliminarMatricula(): void {
    const matricula = this.aEliminar();
    if (!matricula?.idMatricula) {
      return;
    }
    this.matriculaService.eliminarMatricula(matricula.idMatricula).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarMatriculas();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
