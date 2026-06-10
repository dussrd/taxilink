import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallSettlementDrivers } from './getall-settlement-drivers';

describe('GetallSettlementDrivers', () => {
  let component: GetallSettlementDrivers;
  let fixture: ComponentFixture<GetallSettlementDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallSettlementDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallSettlementDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
