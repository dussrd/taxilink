import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateClients } from './create-clients';

describe('CreateClients', () => {
  let component: CreateClients;
  let fixture: ComponentFixture<CreateClients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateClients],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateClients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
