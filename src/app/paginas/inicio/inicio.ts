import { Component, signal, inject } from '@angular/core';
import { refugios } from '../../datos/refugios';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Mochila } from '../../servicios/mochila';
import { RouterLink } from '@angular/router';
@Component({
  imports: [TarjetaRefugio, RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly refugios = refugios; 
  protected readonly reservasSolicitadas = signal(0); 
  protected readonly mochila = inject(Mochila);

  protected registrarReserva(id: String): void {
    void id; 
    this.reservasSolicitadas.update((total) => total + 1); 
  }
}
