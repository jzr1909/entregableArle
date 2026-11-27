import { Component, computed, inject } from '@angular/core';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-mis-favoritos',
  imports: [],
  templateUrl: './mis-favoritos.html',
})
export class MisFavoritos {
  private readonly catalogo = inject(Catalogo);
  private readonly favoritos = inject(Favoritos);

  protected readonly guardados = computed(() =>
    this.catalogo.todos().filter((r) => this.favoritos.esFavorito(r.id)),
  );
}