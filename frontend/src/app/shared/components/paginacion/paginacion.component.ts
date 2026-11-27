import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-paginacion',
  standalone: false,
  template: `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
      <small class="text-muted">Mostrando {{ desde }} - {{ hasta }} de {{ total }} registros</small>
      @if (totalPaginas > 1) {
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" [class.disabled]="pagina === 1">
            <button class="page-link" (click)="ir(pagina - 1)">&laquo;</button>
          </li>
          @for (p of paginas; track p) {
            <li class="page-item" [class.active]="p === pagina">
              <button class="page-link" (click)="ir(p)">{{ p }}</button>
            </li>
          }
          <li class="page-item" [class.disabled]="pagina === totalPaginas">
            <button class="page-link" (click)="ir(pagina + 1)">&raquo;</button>
          </li>
        </ul>
      }
    </div>
  `
})
export class PaginacionComponent {
  @Input() total = 0;
  @Input() pagina = 1;
  @Input() porPagina = 5;
  @Output() cambioPagina = new EventEmitter<number>();

  get totalPaginas(): number {
    return Math.max(Math.ceil(this.total / this.porPagina), 1);
  }

  get paginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  get desde(): number {
    return this.total === 0 ? 0 : (this.pagina - 1) * this.porPagina + 1;
  }

  get hasta(): number {
    return Math.min(this.pagina * this.porPagina, this.total);
  }

  ir(p: number): void {
    if (p >= 1 && p <= this.totalPaginas) {
      this.cambioPagina.emit(p);
    }
  }
}
