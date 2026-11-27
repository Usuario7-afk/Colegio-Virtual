import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Seccion } from '../../core/models/seccion.model';
import { MensajeService } from '../../core/services/mensaje.service';
import { SeccionService } from '../../core/services/seccion.service';

@Component({
  selector: 'app-seccion-lista',
  standalone: false,
  templateUrl: './seccion-lista.component.html'
})
export class SeccionListaComponent implements OnInit {
  private seccionService = inject(SeccionService);
  private mensajes = inject(MensajeService);
  private destroyRef = inject(DestroyRef);

  secciones = signal<Seccion[]>([]);
  filtro = signal('');
  aEliminar = signal<Seccion | null>(null);

  filtradas = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    return this.secciones().filter(
      (s) => !texto || s.nombreSeccion.toLowerCase().includes(texto) || s.periodoAcademico.includes(texto)
    );
  });

  ngOnInit(): void {
    this.listarSecciones();
  }

  listarSecciones(): void {
    this.seccionService
      .listarSecciones()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.secciones.set(datos), error: () => {} });
  }

  eliminarSeccion(): void {
    const seccion = this.aEliminar();
    if (!seccion?.idSeccion) {
      return;
    }
    this.seccionService.eliminarSeccion(seccion.idSeccion).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarSecciones();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
