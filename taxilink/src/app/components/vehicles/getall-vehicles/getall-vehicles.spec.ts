import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallVehicles } from './getall-vehicles';

describe('GetallVehicles', () => {
  let component: GetallVehicles;
  let fixture: ComponentFixture<GetallVehicles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallVehicles],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallVehicles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
