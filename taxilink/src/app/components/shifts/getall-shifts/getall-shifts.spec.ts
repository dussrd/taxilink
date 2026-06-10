import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallShifts } from './getall-shifts';

describe('GetallShifts', () => {
  let component: GetallShifts;
  let fixture: ComponentFixture<GetallShifts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallShifts],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallShifts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
