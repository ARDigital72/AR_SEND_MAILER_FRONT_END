import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMailComponent } from './add-mail.component';

describe('AddMailComponent', () => {
  let component: AddMailComponent;
  let fixture: ComponentFixture<AddMailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddMailComponent]
    });
    fixture = TestBed.createComponent(AddMailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
