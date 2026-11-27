import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuiaSeguridad } from './guia-seguridad';

describe('GuiaSeguridad', () => {
  let component: GuiaSeguridad;
  let fixture: ComponentFixture<GuiaSeguridad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuiaSeguridad],
    }).compileComponents();

    fixture = TestBed.createComponent(GuiaSeguridad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
