import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sideboard } from './sideboard';

describe('Sideboard', () => {
  let component: Sideboard;
  let fixture: ComponentFixture<Sideboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sideboard],
    }).compileComponents();

    fixture = TestBed.createComponent(Sideboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
