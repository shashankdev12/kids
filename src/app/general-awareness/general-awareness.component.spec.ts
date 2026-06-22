import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralAwarenessComponent } from './general-awareness.component';

describe('GeneralAwarenessComponent', () => {
  let component: GeneralAwarenessComponent;
  let fixture: ComponentFixture<GeneralAwarenessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GeneralAwarenessComponent]
    });
    fixture = TestBed.createComponent(GeneralAwarenessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
