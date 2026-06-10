import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSettlements } from './create-settlements';

describe('CreateSettlements', () => {
  let component: CreateSettlements;
  let fixture: ComponentFixture<CreateSettlements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSettlements],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateSettlements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
