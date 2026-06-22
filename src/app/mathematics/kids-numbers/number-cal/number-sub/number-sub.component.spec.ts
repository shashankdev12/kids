import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberSubComponent } from './number-sub.component';

describe('NumberSubComponent', () => {
  let component: NumberSubComponent;
  let fixture: ComponentFixture<NumberSubComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NumberSubComponent]
    });
    fixture = TestBed.createComponent(NumberSubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
