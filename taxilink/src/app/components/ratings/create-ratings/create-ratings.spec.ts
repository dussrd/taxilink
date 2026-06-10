import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRatings } from './create-ratings';

describe('CreateRatings', () => {
  let component: CreateRatings;
  let fixture: ComponentFixture<CreateRatings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateRatings],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateRatings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
