import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallPayments } from './getall-payments';

describe('GetallPayments', () => {
  let component: GetallPayments;
  let fixture: ComponentFixture<GetallPayments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallPayments],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallPayments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
