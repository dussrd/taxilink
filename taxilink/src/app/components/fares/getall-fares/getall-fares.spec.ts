import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallFares } from './getall-fares';

describe('GetallFares', () => {
  let component: GetallFares;
  let fixture: ComponentFixture<GetallFares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallFares],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallFares);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
