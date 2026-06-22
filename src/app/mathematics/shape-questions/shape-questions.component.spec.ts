import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShapeQuestionsComponent } from './shape-questions.component';

describe('ShapeQuestionsComponent', () => {
  let component: ShapeQuestionsComponent;
  let fixture: ComponentFixture<ShapeQuestionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShapeQuestionsComponent]
    });
    fixture = TestBed.createComponent(ShapeQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
