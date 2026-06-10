import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCompanies } from './update-companies';

describe('UpdateCompanies', () => {
  let component: UpdateCompanies;
  let fixture: ComponentFixture<UpdateCompanies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateCompanies],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateCompanies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
