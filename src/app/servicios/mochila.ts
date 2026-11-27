import { Injectable, computed, signal } from '@angular/core';


export interface ObjetoMochila {
    nombre: string, 
    listo: boolean; 
}
@Injectable({ providedIn: 'root'})
export class Mochila {
    private readonly items = signal<ObjetoMochila[]>([]);

  readonly lista = this.items.asReadonly();
  readonly faltan = computed(
    () => this.items().filter((item) => !item.listo).length,
  );

  agregar(nombre: string): void {
    this.items.update((actuales) => [...actuales, { nombre, listo: false }]);
  }

  marcar(nombre: string): void {
    this.items.update((actuales) =>
      actuales.map((item) =>
        item.nombre === nombre ? { ...item, listo: true } : item,
      ),
    );
  }
}
