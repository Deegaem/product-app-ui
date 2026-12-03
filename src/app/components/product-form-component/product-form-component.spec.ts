import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductFormComponent } from './product-form-component';
import { ProductService } from '../../services/product-service';
import { Product } from '../../Models/product';

describe('ProductFormComponent', () => {
  let productServiceMock: {
    getProduct: ReturnType<typeof vi.fn>;
    addProduct: ReturnType<typeof vi.fn>;
    updateProduct: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    productServiceMock = {
      getProduct: vi.fn(),
      addProduct: vi.fn().mockReturnValue(of({} as Product)),
      updateProduct: vi.fn().mockReturnValue(of({} as Product)),
    };

    await TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: productServiceMock },
      ],
    }).compileComponents();
  });

  it('should validate required fields and price bounds in Create mode', () => {
    const fixture = TestBed.createComponent(ProductFormComponent);
    fixture.detectChanges();

    const form = fixture.componentInstance.productForm;
    expect(form.invalid).toBe(true);

    form.setValue({
      product_name: 'Desk Lamp',
      description: 'LED lamp',
      price: 600, // Exceeds max 500
    });
    expect(form.controls.price.invalid).toBe(true);

    form.controls.price.setValue(45);
    expect(form.valid).toBe(true);
  });

  it('should call addProduct and navigate to /products in Create mode', () => {
    const fixture = TestBed.createComponent(ProductFormComponent);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate');
    fixture.detectChanges();

    fixture.componentInstance.productForm.setValue({
      product_name: 'Desk Lamp',
      description: 'LED lamp',
      price: 45,
    });

    fixture.componentInstance.onSubmit();

    expect(productServiceMock.addProduct).toHaveBeenCalledWith({
      product_name: 'Desk Lamp',
      description: 'LED lamp',
      price: 45,
    });
    expect(navSpy).toHaveBeenCalledWith(['/products']);
  });

  it('should load existing product and call updateProduct in Edit mode', () => {
    const existing: Product = {
      product_id: '55',
      product_name: 'Monitor',
      description: '27-inch 4K',
      price: 350,
    };
    productServiceMock.getProduct.mockReturnValue(of(existing));

    const fixture = TestBed.createComponent(ProductFormComponent);
    fixture.componentRef.setInput('id', '55');
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate');

    fixture.detectChanges();

    expect(productServiceMock.getProduct).toHaveBeenCalledWith('55');
    expect(fixture.componentInstance.productForm.getRawValue()).toEqual({
      product_name: 'Monitor',
      description: '27-inch 4K',
      price: 350,
    });

    fixture.componentInstance.productForm.controls.price.setValue(320);
    fixture.componentInstance.onSubmit();

    expect(productServiceMock.updateProduct).toHaveBeenCalledWith({
      product_id: '55',
      product_name: 'Monitor',
      description: '27-inch 4K',
      price: 320,
    });
    expect(navSpy).toHaveBeenCalledWith(['/products']);
  });
});

