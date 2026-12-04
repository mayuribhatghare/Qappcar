import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarFilters } from './car-filters';

describe('CarFilters', () => {
  let component: CarFilters;
  let fixture: ComponentFixture<CarFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
