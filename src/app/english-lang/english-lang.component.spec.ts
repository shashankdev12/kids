import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnglishLangComponent } from './english-lang.component';

describe('EnglishLangComponent', () => {
  let component: EnglishLangComponent;
  let fixture: ComponentFixture<EnglishLangComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EnglishLangComponent]
    });
    fixture = TestBed.createComponent(EnglishLangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
