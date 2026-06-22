import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraceNumberComponent } from './trace-number.component';

describe('TraceNumberComponent', () => {
  let component: TraceNumberComponent;
  let fixture: ComponentFixture<TraceNumberComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TraceNumberComponent]
    });
    fixture = TestBed.createComponent(TraceNumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
