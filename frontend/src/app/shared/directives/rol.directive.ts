import { Directive, Input, TemplateRef, ViewContainerRef, effect, inject, signal } from '@angular/core';
import { NombreRol } from '../../core/models/rol.model';
import { AuthService } from '../../core/services/auth.service';

// uso: <button *appRol="['ADMIN']">...</button>
@Directive({ selector: '[appRol]', standalone: false })
export class RolDirective {
  private template = inject(TemplateRef<unknown>);
  private contenedor = inject(ViewContainerRef);
  private auth = inject(AuthService);
  private roles = signal<NombreRol[]>([]);
  private visible = false;

  @Input() set appRol(roles: NombreRol[]) {
    this.roles.set(roles);
  }

  constructor() {
    effect(() => {
      const rol = this.auth.usuario()?.rol;
      const mostrar = !!rol && this.roles().includes(rol);
      if (mostrar && !this.visible) {
        this.contenedor.createEmbeddedView(this.template);
        this.visible = true;
      } else if (!mostrar && this.visible) {
        this.contenedor.clear();
        this.visible = false;
      }
    });
  }
}
