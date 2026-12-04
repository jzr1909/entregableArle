import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';


import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-refugio',
  styleUrl: './detalle-refugio.css',
  templateUrl: './detalle-refugio.html',
})
export class DetalleRefugio {
  readonly id = input.required<string>();
  private readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);

  protected readonly refugio = computed(() => this.catalogo.buscar(this.id()));
}
