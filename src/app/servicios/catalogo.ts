import { Injectable, computed, signal } from '@angular/core';
import { refugios } from '../datos/refugios'; 
import { Refugio, Servicio } from '../modelos/refugio';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  private readonly listaRefugios = signal<Refugio[]>(refugios);

  readonly todos = this.listaRefugios.asReadonly();
  readonly total = computed(() => this.todos().length);

  agregar(refugio: Refugio): void {
    this.listaRefugios.update((actuales) => [...actuales, refugio]);
  }


  porServicio(servicio: Servicio): Refugio[] {
    return this.todos().filter((r) => r.servicios.includes(servicio));
  }

  buscar(id: string): Refugio | undefined {
    return this.todos().find((r) => r.id === id);
  }
}