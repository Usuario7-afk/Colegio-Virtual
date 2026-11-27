import { Directive, HostBinding, Input } from '@angular/core';

// pinta la nota de rojo si esta desaprobada (menor a 11) y de azul si esta aprobada
@Directive({ selector: '[appResaltarNota]', standalone: false })
export class ResaltarNotaDirective {
  @Input() appResaltarNota: number | null | undefined = null;

  @HostBinding('class.nota-desaprobada')
  get desaprobada(): boolean {
    return this.tieneNota() && Number(this.appResaltarNota) < 11;
  }

  @HostBinding('class.nota-aprobada')
  get aprobada(): boolean {
    return this.tieneNota() && Number(this.appResaltarNota) >= 11;
  }

  private tieneNota(): boolean {
    return this.appResaltarNota !== null && this.appResaltarNota !== undefined;
  }
}
