import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CargaService {
  private pendientes = signal(0);
  cargando = computed(() => this.pendientes() > 0);

  iniciar(): void {
    this.pendientes.update((n) => n + 1);
  }

  terminar(): void {
    this.pendientes.update((n) => Math.max(n - 1, 0));
  }
}
