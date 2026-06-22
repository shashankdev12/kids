import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberCalComponent } from './number-cal.component';

describe('NumberCalComponent', () => {
  let component: NumberCalComponent;
  let fixture: ComponentFixture<NumberCalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NumberCalComponent]
    });
    fixture = TestBed.createComponent(NumberCalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
