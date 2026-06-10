import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateClients } from './update-clients';

describe('UpdateClients', () => {
  let component: UpdateClients;
  let fixture: ComponentFixture<UpdateClients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateClients],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateClients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
