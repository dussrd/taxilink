import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallCompanies } from './getall-companies';

describe('GetallCompanies', () => {
  let component: GetallCompanies;
  let fixture: ComponentFixture<GetallCompanies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallCompanies],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallCompanies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
