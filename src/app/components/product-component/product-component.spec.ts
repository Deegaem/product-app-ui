import { TestBed } from '@angular/core/testing';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductComponent } from './product-component';
import { Product } from '../../Models/product';

describe('ProductComponent', () => {
  const mockProduct: Product = {
    product_id: '1',
    product_name: 'Laptop Stand',
    description: 'Aluminum stand',
    price: 75,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductComponent],
    }).compileComponents();
  });

  it('should render product details', () => {
    const fixture = TestBed.createComponent(ProductComponent);
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h4')?.textContent).toContain('Laptop Stand');
    expect(el.querySelector('.card-text')?.textContent).toContain('Aluminum stand');
    expect(el.querySelector('h6')?.textContent).toContain('75');
  });

  it('should emit editProductEvent when Edit button is clicked', () => {
    const fixture = TestBed.createComponent(ProductComponent);
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();

    const editSpy = vi.fn();
    fixture.componentInstance.editProductEvent.subscribe(editSpy);

    const editBtn = fixture.nativeElement.querySelector('.btn-outline-primary') as HTMLButtonElement;
    editBtn.click();

    expect(editSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should emit removeProductEvent when Remove button is clicked', () => {
    const fixture = TestBed.createComponent(ProductComponent);
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();

    const removeSpy = vi.fn();
    fixture.componentInstance.removeProductEvent.subscribe(removeSpy);

    const removeBtn = fixture.nativeElement.querySelector('.btn-outline-danger') as HTMLButtonElement;
    removeBtn.click();

    expect(removeSpy).toHaveBeenCalledWith(mockProduct);
  });
});

