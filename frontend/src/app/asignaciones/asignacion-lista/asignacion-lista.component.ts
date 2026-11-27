import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Asignacion } from '../../core/models/asignacion.model';
import { AsignacionService } from '../../core/services/asignacion.service';
import { MensajeService } from '../../core/services/mensaje.service';

@Component({
  selector: 'app-asignacion-lista',
  standalone: false,
  templateUrl: './asignacion-lista.component.html'
})
export class AsignacionListaComponent implements OnInit {
  private asignacionService = inject(AsignacionService);
  private mensajes = inject(MensajeService);
  private destroyRef = inject(DestroyRef);

  readonly porPagina = 8;
  asignaciones = signal<Asignacion[]>([]);
  filtro = signal('');
  pagina = signal(1);
  aEliminar = signal<Asignacion | null>(null);

  filtradas = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.asignaciones().filter((a) => {
      const docente = `${a.docente?.usuario.nombre} ${a.docente?.usuario.apellido}`.toLowerCase();
      return !texto || docente.includes(texto) || (a.curso?.nombre ?? '').toLowerCase().includes(texto);
    });
  });

  paginadas = computed(() => {
    const inicio = (this.pagina() - 1) * this.porPagina;
    return this.filtradas().slice(inicio, inicio + this.porPagina);
  });

  ngOnInit(): void {
    this.listarAsignaciones();
  }

  listarAsignaciones(): void {
    this.asignacionService
      .listarAsignaciones()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.asignaciones.set(datos), error: () => {} });
  }

  buscar(texto: string): void {
    this.filtro.set(texto);
    this.pagina.set(1);
  }

  eliminarAsignacion(): void {
    const asignacion = this.aEliminar();
    if (!asignacion?.idAsignacion) {
      return;
    }
    this.asignacionService.eliminarAsignacion(asignacion.idAsignacion).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarAsignaciones();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
