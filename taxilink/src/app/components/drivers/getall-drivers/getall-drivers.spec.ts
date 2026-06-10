import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallDrivers } from './getall-drivers';

describe('GetallDrivers', () => {
  let component: GetallDrivers;
  let fixture: ComponentFixture<GetallDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
