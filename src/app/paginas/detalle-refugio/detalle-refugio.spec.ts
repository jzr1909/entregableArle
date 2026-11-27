import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetalleRefugio } from './detalle-refugio';

describe('DetalleRefugio', () => {
  let component: DetalleRefugio;
  let fixture: ComponentFixture<DetalleRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleRefugio],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleRefugio);
    fixture.componentRef.setInput('id', 'Cabaña 1');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});