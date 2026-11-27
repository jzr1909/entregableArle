import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NuevoRefugio } from './nuevo-refugio';
import { Catalogo } from '../../servicios/catalogo';
import { provideRouter } from '@angular/router';

describe('NuevoRefugio', () => {
  let component: NuevoRefugio;
  let catalogo: Catalogo; 
  let fixture: ComponentFixture<NuevoRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoRefugio],
      providers: [provideRouter ([{ path: 'refugio/:id', component: NuevoRefugio }])]
    }).compileComponents();

    catalogo = TestBed.inject(Catalogo); 
    

    fixture = TestBed.createComponent(NuevoRefugio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('no agrega refugio si el formulario es inválido', () => {
    const totalAntes = catalogo.total();
    component['guardar']();
    expect(catalogo.total()).toBe(totalAntes);
  });

  it('agrega refugio al catálogo cuando el formulario es válido', () => {
    const totalAntes = catalogo.total();
    component['form'].setValue({
      id: 'Cabaña 4',
      autor: 'Caminante 4',
      texto: 'Refugio amplio con fogón y acceso por camino de herradura.',
      tieneAgua: true,
    });
    component['alternarServicio']('camas');

    component['guardar']();

    expect(catalogo.total()).toBe(totalAntes + 1);
    expect(catalogo.buscar('Cabaña 4')?.servicios).toEqual(['camas']);
  });
});
