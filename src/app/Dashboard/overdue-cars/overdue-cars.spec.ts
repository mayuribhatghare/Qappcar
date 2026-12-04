import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverdueCars } from './overdue-cars';

describe('OverdueCars', () => {
  let component: OverdueCars;
  let fixture: ComponentFixture<OverdueCars>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverdueCars]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OverdueCars);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
