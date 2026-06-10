import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallRatings } from './getall-ratings';

describe('GetallRatings', () => {
  let component: GetallRatings;
  let fixture: ComponentFixture<GetallRatings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallRatings],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallRatings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
