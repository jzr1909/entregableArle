import { TestBed } from '@angular/core/testing';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let servicio: Catalogo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(Catalogo);
  });

 it('filtra por servicio correctamente', () => {
    const conCamas = servicio.porServicio('camas');
    expect(conCamas.length).toBe(1);
    expect(conCamas[0].id).toBe('Cabaña 2');
  });

  it('agrega un refugio nuevo y aumenta el total', () => {
    const inicial = servicio.total();
    servicio.agregar({
      id: 'Cabaña 3',
      autor: 'Caminante 3',
      texto: 'Buena cobertura y zona segura cerca del sendero.',
      servicios: ['cocina', 'baños'],
      tieneAgua: true,
    });

    expect(servicio.total()).toBe(inicial + 1);
    expect(servicio.buscar('Cabaña 3')?.autor).toBe('Caminante 3');
  });
});
