import { Component, input, output } from '@angular/core';
import { Refugio } from '../../modelos/refugio';

@Component({
  imports: [],
  selector: 'app-tarjeta-refugio',
  styleUrl: './tarjeta-refugio.css',
  templateUrl: './tarjeta-refugio.html',
})
export class TarjetaRefugio {

  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();  

  protected pedirReserva(): void {
    this.reservar.emit(this.refugio().id); 
  }
}
