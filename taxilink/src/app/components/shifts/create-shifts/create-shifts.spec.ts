import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateShifts } from './create-shifts';

describe('CreateShifts', () => {
  let component: CreateShifts;
  let fixture: ComponentFixture<CreateShifts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateShifts],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateShifts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
