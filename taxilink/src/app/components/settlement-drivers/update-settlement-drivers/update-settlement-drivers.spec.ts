import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSettlementDrivers } from './update-settlement-drivers';

describe('UpdateSettlementDrivers', () => {
  let component: UpdateSettlementDrivers;
  let fixture: ComponentFixture<UpdateSettlementDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateSettlementDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateSettlementDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
