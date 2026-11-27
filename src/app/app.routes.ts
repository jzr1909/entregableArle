import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaRefugios } from './paginas/lista-refugios/lista-refugios';
import { DetalleRefugio } from './paginas/detalle-refugio/detalle-refugio';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { NuevoRefugio } from './paginas/nuevo-refugio/nuevo-refugio';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Refugios - Inicio' },
  { path: 'refugios', component: ListaRefugios, title: 'Explorar refugios' },
  { path: 'refugio/:id', component: DetalleRefugio, title: 'Detalle del refugio' },
  { path: 'favoritos', component: MisFavoritos, title: 'Mis favoritos' },
  { path: 'guia', component: GuiaSeguridad, title: 'Guía de seguridad' },
  { path: 'ayuda', redirectTo: 'guia', pathMatch: 'full' },
  { path: 'nuevo', component: NuevoRefugio, title: 'Nuevo refugio'},
   { path: '**', component: NoEncontrada, title: 'Página no encontrada' }
];
