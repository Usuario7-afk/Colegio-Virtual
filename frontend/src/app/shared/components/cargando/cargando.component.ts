import { Component, inject } from '@angular/core';
import { CargaService } from '../../../core/services/carga.service';

@Component({
  selector: 'app-cargando',
  standalone: false,
  template: `
    @if (carga.cargando()) {
      <div class="barra-carga"><div class="progreso"></div></div>
    }
  `
})
export class CargandoComponent {
  carga = inject(CargaService);
}
