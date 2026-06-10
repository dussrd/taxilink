import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallTrips } from './getall-trips';

describe('GetallTrips', () => {
  let component: GetallTrips;
  let fixture: ComponentFixture<GetallTrips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallTrips],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallTrips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
