import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: false,
  template: `
    @if (visible) {
      <div class="modal d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ titulo }}</h5>
              <button type="button" class="btn-close" (click)="cancelar.emit()" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body">
              <p class="mb-0">{{ mensaje }}</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="cancelar.emit()">Cancelar</button>
              <button type="button" class="btn btn-{{ tipo }}" (click)="confirmar.emit()">{{ textoBoton }}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-backdrop fade show"></div>
    }
  `
})
export class ConfirmModalComponent {
  @Input() visible = false;
  @Input() titulo = 'Confirmar';
  @Input() mensaje = '¿Está seguro?';
  @Input() textoBoton = 'Aceptar';
  @Input() tipo: 'danger' | 'primary' | 'warning' = 'danger';
  @Output() confirmar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();
}
