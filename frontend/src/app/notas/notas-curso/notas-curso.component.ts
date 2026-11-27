import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Asignacion } from '../../core/models/asignacion.model';
import { Nota, NotaAlumno } from '../../core/models/nota.model';
import { DocenteService } from '../../core/services/docente.service';
import { MensajeService } from '../../core/services/mensaje.service';
import { NotaService } from '../../core/services/nota.service';

@Component({
  selector: 'app-notas-curso',
  standalone: false,
  templateUrl: './notas-curso.component.html'
})
export class NotasCursoComponent implements OnInit {
  private notaService = inject(NotaService);
  private docenteService = inject(DocenteService);
  private mensajes = inject(MensajeService);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  readonly maximoNotas = NotaService.MAXIMO_NOTAS;
  readonly columnas = Array.from({ length: NotaService.MAXIMO_NOTAS }, (_, i) => i);

  idCurso = Number(this.route.snapshot.paramMap.get('idCurso'));
  curso = signal<Asignacion | null>(null);
  registros = signal<NotaAlumno[]>([]);
  filtro = signal('');
  aEliminar = signal<Nota | null>(null);

  filtrados = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.registros().filter((r) => !texto || r.alumno.toLowerCase().includes(texto) || r.dni.includes(texto));
  });

  aprobados = computed(() => this.registros().filter((r) => r.promedio !== null && r.promedio >= 11).length);
  desaprobados = computed(() => this.registros().filter((r) => r.promedio !== null && r.promedio < 11).length);

  ngOnInit(): void {
    this.docenteService
      .misCursos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (lista) => this.curso.set(lista.find((a) => a.idCurso === this.idCurso) ?? null), error: () => {} });

    this.listarNotas();
  }

  listarNotas(): void {
    this.notaService
      .listarNotasCurso(this.idCurso)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.registros.set(datos), error: () => {} });
  }

  puedeAgregar(r: NotaAlumno): boolean {
    return r.notas.length < this.maximoNotas && Number(r.sumaPonderacion) < 100;
  }

  eliminarNota(): void {
    const nota = this.aEliminar();
    if (!nota?.idNota) {
      return;
    }
    this.notaService.eliminarNota(nota.idNota).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarNotas();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
