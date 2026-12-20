import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCarD } from './product-car-d';

describe('ProductCarD', () => {
  let component: ProductCarD;
  let fixture: ComponentFixture<ProductCarD>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCarD],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCarD);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
