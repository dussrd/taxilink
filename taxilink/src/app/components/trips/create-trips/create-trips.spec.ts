import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTrips } from './create-trips';

describe('CreateTrips', () => {
  let component: CreateTrips;
  let fixture: ComponentFixture<CreateTrips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTrips],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateTrips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
