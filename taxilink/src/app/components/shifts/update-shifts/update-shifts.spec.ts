import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateShifts } from './update-shifts';

describe('UpdateShifts', () => {
  let component: UpdateShifts;
  let fixture: ComponentFixture<UpdateShifts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateShifts],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateShifts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
