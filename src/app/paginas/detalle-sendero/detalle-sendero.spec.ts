import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetalleSendero } from './detalle-sendero';
import { Sendero } from '../../modelos/senderos';

describe('DetalleSendero', () => {
  let component: DetalleSendero;
  let fixture: ComponentFixture<DetalleSendero>;

  const senderoMock: Sendero = {
    id: 'canon-viento',
    nombre: 'Cañón del Viento',
    region: 'Sierra Roja',
    distanciaKm: 14,
    desnivelM: 980,
    dificultad: 'alta',
    descripcion: 'Travesía expuesta con vistas amplias.',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSendero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleSendero);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('sendero', senderoMock);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});