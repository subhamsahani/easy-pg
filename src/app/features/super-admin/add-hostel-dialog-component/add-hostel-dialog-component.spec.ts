import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddHostelDialogComponent } from './add-hostel-dialog-component';

describe('AddHostelDialogComponent', () => {
  let component: AddHostelDialogComponent;
  let fixture: ComponentFixture<AddHostelDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddHostelDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddHostelDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
