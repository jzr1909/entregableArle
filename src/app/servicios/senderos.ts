import { Injectable, computed, signal } from '@angular/core';
import { Dificultad, Sendero } from '../modelos/senderos';
import { httpResource } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Senderos {
  readonly recurso = httpResource<Sendero[]>(() => '/datos/senderos.json');

  readonly cargando = computed(() => this.recurso.isLoading());
  readonly error = computed(() => this.recurso.error());

  readonly todos = computed<Sendero[]>(() =>
    this.recurso.hasValue() ? this.recurso.value() : []
  );

  readonly filtroDificultad = signal<'todas' | Dificultad>('todas');

  readonly filtrados = computed<Sendero[]>(() => {
    const dif = this.filtroDificultad();
    const lista = this.todos();
    if (dif === 'todas') return lista;
    return lista.filter((s) => s.dificultad === dif);
  });

  porId(id: string): Sendero | undefined {
    return this.todos().find((s) => s.id === id);
  }
}