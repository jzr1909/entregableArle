import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaRefugios } from './lista-refugios';

describe('ListaRefugios', () => {
  let component: ListaRefugios;
  let fixture: ComponentFixture<ListaRefugios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaRefugios],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ListaRefugios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
