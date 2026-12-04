import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeveritySummary } from './severity-summary';

describe('SeveritySummary', () => {
  let component: SeveritySummary;
  let fixture: ComponentFixture<SeveritySummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeveritySummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeveritySummary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
