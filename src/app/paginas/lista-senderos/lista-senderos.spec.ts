import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ListaSenderos } from './lista-senderos';

describe('ListaSenderos', () => {
  let component: ListaSenderos;
  let fixture: ComponentFixture<ListaSenderos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSenderos],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaSenderos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});