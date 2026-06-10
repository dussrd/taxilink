import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSettlementDrivers } from './create-settlement-drivers';

describe('CreateSettlementDrivers', () => {
  let component: CreateSettlementDrivers;
  let fixture: ComponentFixture<CreateSettlementDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSettlementDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateSettlementDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
