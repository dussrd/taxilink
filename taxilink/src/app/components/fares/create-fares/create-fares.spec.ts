import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFares } from './create-fares';

describe('CreateFares', () => {
  let component: CreateFares;
  let fixture: ComponentFixture<CreateFares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateFares],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateFares);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
