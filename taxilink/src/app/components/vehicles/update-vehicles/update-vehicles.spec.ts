import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateVehicles } from './update-vehicles';

describe('UpdateVehicles', () => {
  let component: UpdateVehicles;
  let fixture: ComponentFixture<UpdateVehicles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateVehicles],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateVehicles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
