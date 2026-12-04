import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dificultad } from '../../modelos/senderos';
import { Senderos } from '../../servicios/senderos';

@Component({
  selector: 'app-lista-senderos',
  imports: [RouterLink],
  templateUrl: './lista-senderos.html',
  styleUrl: './lista-senderos.css'
})
export class ListaSenderos {
  readonly dificultad = input<Dificultad | 'todas'>('todas');
  protected readonly servicio = inject(Senderos);

  protected readonly visibles = computed(() => {
    const dif = this.dificultad();
    const lista = this.servicio.todos();
    if (!dif || dif === 'todas') return lista;
    return lista.filter((s) => s.dificultad === dif);
  });

  constructor() {
    effect(() => {
      const dif = this.dificultad();
      if (dif) {
        this.servicio.filtroDificultad.set(dif);
      }
    });
  }
}