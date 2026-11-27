import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Servicio } from '../../modelos/refugio';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  selector: 'app-lista-refugios',
  imports: [RouterLink],
  templateUrl: './lista-refugios.html',
})
export class ListaRefugios {
  readonly servicio = input<Servicio | undefined>(undefined);
  private readonly catalogo = inject(Catalogo);
  private readonly router = inject(Router);

  protected readonly copiado = signal(false);

  protected readonly filtrados = computed(() => {
    const s = this.servicio();
    return s ? this.catalogo.porServicio(s) : this.catalogo.todos();
  });

  filtrar(s?: Servicio): void {
    this.copiado.set(false);
    this.router.navigate([], {
      queryParams: { servicio: s || null },
      queryParamsHandling: 'merge',
    });
  }

  get urlActual(): string {
    return typeof window !== 'undefined' ? window.location.href : '';
  }

  async copiarEnlace(): Promise<void> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(this.urlActual);
      this.copiado.set(true);
    }
  }
}