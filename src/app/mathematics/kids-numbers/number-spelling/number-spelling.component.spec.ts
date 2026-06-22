import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberSpellingComponent } from './number-spelling.component';

describe('NumberSpellingComponent', () => {
  let component: NumberSpellingComponent;
  let fixture: ComponentFixture<NumberSpellingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NumberSpellingComponent]
    });
    fixture = TestBed.createComponent(NumberSpellingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
