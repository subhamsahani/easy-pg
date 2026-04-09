import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageHostelsComponent } from './manage-hostels-component';

describe('ManageHostelsComponent', () => {
  let component: ManageHostelsComponent;
  let fixture: ComponentFixture<ManageHostelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageHostelsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageHostelsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
