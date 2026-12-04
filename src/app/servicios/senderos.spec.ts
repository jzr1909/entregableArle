import { TestBed } from '@angular/core/testing';
import { Senderos } from './senderos';

describe('Senderos', () => {
  let service: Senderos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Senderos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
