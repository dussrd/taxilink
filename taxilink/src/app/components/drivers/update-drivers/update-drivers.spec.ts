import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateDrivers } from './update-drivers';

describe('UpdateDrivers', () => {
  let component: UpdateDrivers;
  let fixture: ComponentFixture<UpdateDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
