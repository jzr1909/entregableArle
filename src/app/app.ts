import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Favoritos } from './servicios/favoritos';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal('2026');
  protected readonly favoritos = inject(Favoritos);
}
