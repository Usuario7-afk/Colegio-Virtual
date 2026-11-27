import { Component, inject } from '@angular/core';
import { MensajeService } from '../../../core/services/mensaje.service';

@Component({
  selector: 'app-mensajes',
  standalone: false,
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3">
      @for (m of servicio.mensajes(); track m.id) {
        <div class="toast show align-items-center text-bg-{{ m.tipo }} border-0 mb-2" role="alert">
          <div class="d-flex">
            <div class="toast-body">
              @switch (m.tipo) {
                @case ('success') { <i class="bi bi-check-circle me-1"></i> }
                @case ('danger') { <i class="bi bi-x-circle me-1"></i> }
                @default { <i class="bi bi-exclamation-triangle me-1"></i> }
              }
              {{ m.texto }}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" (click)="servicio.quitar(m.id)"></button>
          </div>
        </div>
      }
    </div>
  `
})
export class MensajesComponent {
  servicio = inject(MensajeService);
}
