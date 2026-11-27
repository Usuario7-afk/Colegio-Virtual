import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Usuario } from '../../core/models/usuario.model';
import { AuthService } from '../../core/services/auth.service';
import { MensajeService } from '../../core/services/mensaje.service';
import { UsuarioService } from '../../core/services/usuario.service';

@Component({
  selector: 'app-usuario-lista',
  standalone: false,
  templateUrl: './usuario-lista.component.html'
})
export class UsuarioListaComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private mensajes = inject(MensajeService);
  private destroyRef = inject(DestroyRef);
  auth = inject(AuthService);

  readonly porPagina = 5;
  usuarios = signal<Usuario[]>([]);
  filtro = signal('');
  filtroRol = signal('');
  pagina = signal(1);
  aEliminar = signal<Usuario | null>(null);

  filtrados = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    const rol = this.filtroRol();
    return this.usuarios().filter((u) => {
      const coincideTexto =
        !texto ||
        `${u.nombre} ${u.apellido}`.toLowerCase().includes(texto) ||
        u.dni.includes(texto) ||
        u.email.toLowerCase().includes(texto);
      return coincideTexto && (!rol || u.nombreRol === rol);
    });
  });

  paginados = computed(() => {
    const inicio = (this.pagina() - 1) * this.porPagina;
    return this.filtrados().slice(inicio, inicio + this.porPagina);
  });

  ngOnInit(): void {
    this.listarUsuarios();
  }

  listarUsuarios(): void {
    this.usuarioService
      .listarUsuarios()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (datos) => this.usuarios.set(datos), error: () => {} });
  }

  buscar(texto: string): void {
    this.filtro.set(texto);
    this.pagina.set(1);
  }

  cambiarRol(rol: string): void {
    this.filtroRol.set(rol);
    this.pagina.set(1);
  }

  eliminarUsuario(): void {
    const usuario = this.aEliminar();
    if (!usuario?.idUsuario) {
      return;
    }
    this.usuarioService.eliminarUsuario(usuario.idUsuario).subscribe({
      next: (resp) => {
        this.mensajes.exito(resp.mensaje);
        this.aEliminar.set(null);
        this.listarUsuarios();
      },
      error: () => this.aEliminar.set(null)
    });
  }
}
