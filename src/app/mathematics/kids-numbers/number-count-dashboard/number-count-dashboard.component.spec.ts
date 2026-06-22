import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberCountDashboardComponent } from './number-count-dashboard.component';

describe('NumberCountDashboardComponent', () => {
  let component: NumberCountDashboardComponent;
  let fixture: ComponentFixture<NumberCountDashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NumberCountDashboardComponent]
    });
    fixture = TestBed.createComponent(NumberCountDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
