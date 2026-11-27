import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaRefugio } from './tarjeta-refugio';
import { Refugio } from '../../modelos/refugio';

const REFUGIO_BASE: Refugio = {
  id: 'refugio-base',
  autor: 'Refugio Base',
  texto: "10 personas",
  servicios: ['camas'],
  tieneAgua: true,
  
};

describe('TarjetaRefugio', () => {
  let component: TarjetaRefugio;
  let fixture: ComponentFixture<TarjetaRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaRefugio],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaRefugio);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('refugio', REFUGIO_BASE);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el nombre del refugio', async () => {
    fixture.componentRef.setInput('refugio', {
      ...REFUGIO_BASE,
      id: 'refugio-1',
      autor: 'Refugio del Páramo',
    });
    await fixture.whenStable();

    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('Refugio del Páramo');
  });
});