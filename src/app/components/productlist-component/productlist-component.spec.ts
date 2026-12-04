import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Swal from 'sweetalert2';
import { ProductlistComponent } from './productlist-component';
import { ProductService } from '../../services/product-service';
import { Product } from '../../Models/product';

describe('ProductlistComponent', () => {
  const mockProducts: Product[] = [
    { product_id: '1', product_name: 'Item A', description: 'Desc A', price: 20 },
    { product_id: '2', product_name: 'Item B', description: 'Desc B', price: 40 },
  ];

  let productServiceMock: {
    getProducts: ReturnType<typeof vi.fn>;
    removeProduct: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    vi.restoreAllMocks();
    productServiceMock = {
      getProducts: vi.fn().mockReturnValue(of(mockProducts)),
      removeProduct: vi.fn().mockReturnValue(of(undefined)),
    };

    await TestBed.configureTestingModule({
      imports: [ProductlistComponent],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: productServiceMock },
      ],
    }).compileComponents();
  });

  it('should load and display products on init', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    fixture.detectChanges();

    expect(productServiceMock.getProducts).toHaveBeenCalledOnce();
    const cards = fixture.nativeElement.querySelectorAll('app-product');
    expect(cards.length).toBe(2);
  });

  it('should filter products when searching by name or description', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    fixture.detectChanges();

    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('input[type="text"]');
    searchInput.value = 'Item B';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('app-product');
    expect(cards.length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Item B');
  });

  it('should reset search when clear button is clicked', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    fixture.detectChanges();

    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('input[type="text"]');
    searchInput.value = 'NonExistent';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-product').length).toBe(0);

    const clearBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.input-group button');
    clearBtn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-product').length).toBe(2);
  });

  it('should sort products by price descending', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    select.value = 'price';
    select.dispatchEvent(new Event('change'));

    fixture.componentInstance.toggleSortDirection();
    fixture.detectChanges();

    const sorted = (fixture.componentInstance as any).filteredProducts();
    expect(sorted[0].product_id).toBe('2');
    expect(sorted[1].product_id).toBe('1');
  });

  it('should navigate to /product-form when addProduct is called', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate');

    fixture.componentInstance.addProduct();
    expect(navSpy).toHaveBeenCalledWith(['/product-form']);
  });

  it('should navigate to /product-form/:id when editProduct is called', () => {
    const fixture = TestBed.createComponent(ProductlistComponent);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate');

    fixture.componentInstance.editProduct(mockProducts[0]);
    expect(navSpy).toHaveBeenCalledWith(['/product-form', '1']);
  });

  it('should remove product from list after SweetAlert confirmation', async () => {
    vi.spyOn(Swal, 'fire').mockResolvedValue({ isConfirmed: true } as any);

    const fixture = TestBed.createComponent(ProductlistComponent);
    fixture.detectChanges();

    await fixture.componentInstance.removeProduct(mockProducts[0]);
    fixture.detectChanges();

    expect(productServiceMock.removeProduct).toHaveBeenCalledWith('1');
    const cards = fixture.nativeElement.querySelectorAll('app-product');
    expect(cards.length).toBe(1);
  });
});
