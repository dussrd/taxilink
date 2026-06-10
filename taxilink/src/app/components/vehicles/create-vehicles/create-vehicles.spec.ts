import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVehicles } from './create-vehicles';

describe('CreateVehicles', () => {
  let component: CreateVehicles;
  let fixture: ComponentFixture<CreateVehicles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVehicles],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateVehicles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
