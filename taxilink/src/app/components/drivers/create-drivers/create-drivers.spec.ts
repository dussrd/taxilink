import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDrivers } from './create-drivers';

describe('CreateDrivers', () => {
  let component: CreateDrivers;
  let fixture: ComponentFixture<CreateDrivers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDrivers],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateDrivers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
