import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../modelos/senderos';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterLink],
  templateUrl: './detalle-sendero.html',
  styleUrl: './detalle-sendero.css'
})
export class DetalleSendero {
  readonly sendero = input.required<Sendero>();
}