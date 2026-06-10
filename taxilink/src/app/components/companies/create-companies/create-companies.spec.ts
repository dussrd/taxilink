import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCompanies } from './create-companies';

describe('CreateCompanies', () => {
  let component: CreateCompanies;
  let fixture: ComponentFixture<CreateCompanies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCompanies],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateCompanies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
