import { Injectable, signal } from '@angular/core';

export interface Mensaje {
  id: number;
  tipo: 'success' | 'danger' | 'warning' | 'info';
  texto: string;
}

@Injectable({ providedIn: 'root' })
export class MensajeService {
  private contador = 0;
  mensajes = signal<Mensaje[]>([]);

  exito(texto: string): void {
    this.agregar('success', texto);
  }

  error(texto: string): void {
    this.agregar('danger', texto);
  }

  aviso(texto: string): void {
    this.agregar('warning', texto);
  }

  quitar(id: number): void {
    this.mensajes.update((lista) => lista.filter((m) => m.id !== id));
  }

  private agregar(tipo: Mensaje['tipo'], texto: string): void {
    // si ya se esta mostrando el mismo texto no lo repite
    if (this.mensajes().some((m) => m.texto === texto)) {
      return;
    }
    const id = ++this.contador;
    this.mensajes.update((lista) => [...lista, { id, tipo, texto }]);
    setTimeout(() => this.quitar(id), 4500);
  }
}
