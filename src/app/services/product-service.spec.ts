import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ProductService } from './product-service';
import { CreateProductDto, Product } from '../Models/product';
import { environment } from '../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  const apiUrl = environment.apiUrl;

  const mockProduct: Product = {
    product_id: '101',
    product_name: 'Wireless Mouse',
    description: 'Ergonomic mouse',
    price: 49,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all products via GET', () => {
    service.getProducts().subscribe((products) => {
      expect(products).toEqual([mockProduct]);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('should fetch a single product by id via GET', () => {
    service.getProduct('101').subscribe((product) => {
      expect(product).toEqual(mockProduct);
    });

    const req = httpMock.expectOne(`${apiUrl}/101`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });

  it('should create a product via POST', () => {
    const dto: CreateProductDto = {
      product_name: 'Keyboard',
      description: 'Mechanical',
      price: 120,
    };

    service.addProduct(dto).subscribe((created) => {
      expect(created.product_name).toBe('Keyboard');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(dto);
    req.flush({ product_id: '102', ...dto });
  });

  it('should update a product via PUT', () => {
    service.updateProduct(mockProduct).subscribe((updated) => {
      expect(updated).toEqual(mockProduct);
    });

    const req = httpMock.expectOne(`${apiUrl}/101`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockProduct);
    req.flush(mockProduct);
  });

  it('should delete a product via DELETE', () => {
    service.removeProduct('101').subscribe();

    const req = httpMock.expectOne(`${apiUrl}/101`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});

