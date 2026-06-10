import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetallClients } from './getall-clients';

describe('GetallClients', () => {
  let component: GetallClients;
  let fixture: ComponentFixture<GetallClients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallClients],
    }).compileComponents();

    fixture = TestBed.createComponent(GetallClients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
