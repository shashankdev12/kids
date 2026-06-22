import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KidsNumbersComponent } from './kids-numbers.component';

describe('KidsNumbersComponent', () => {
  let component: KidsNumbersComponent;
  let fixture: ComponentFixture<KidsNumbersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KidsNumbersComponent]
    });
    fixture = TestBed.createComponent(KidsNumbersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
