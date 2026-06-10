import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFares } from './update-fares';

describe('UpdateFares', () => {
  let component: UpdateFares;
  let fixture: ComponentFixture<UpdateFares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateFares],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateFares);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
