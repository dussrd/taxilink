import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallSettlements } from './getall-settlements';

describe('GetallSettlements', () => {
  let component: GetallSettlements;
  let fixture: ComponentFixture<GetallSettlements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallSettlements],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallSettlements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
