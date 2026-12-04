import { TestBed } from '@angular/core/testing';

import { Attachemnts } from './attachemnts';

describe('Attachemnts', () => {
  let service: Attachemnts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Attachemnts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
