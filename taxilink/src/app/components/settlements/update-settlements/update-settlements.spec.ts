import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSettlements } from './update-settlements';

describe('UpdateSettlements', () => {
  let component: UpdateSettlements;
  let fixture: ComponentFixture<UpdateSettlements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateSettlements],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateSettlements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
