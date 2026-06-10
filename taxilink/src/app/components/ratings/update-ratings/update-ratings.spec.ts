import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateRatings } from './update-ratings';

describe('UpdateRatings', () => {
  let component: UpdateRatings;
  let fixture: ComponentFixture<UpdateRatings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateRatings],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateRatings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
