import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { Product } from '../../Models/product';
import { ProductService } from '../../services/product-service';
import { ProductComponent } from '../product-component/product-component';

export type SortField = 'product_name' | 'price';
export type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-productlist',
  imports: [ProductComponent],
  templateUrl: './productlist-component.html',
  styleUrl: './productlist-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductlistComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<Product[]>([]);
  protected readonly isLoading = signal(false);

  // Search & sort state
  protected readonly searchTerm = signal('');
  protected readonly sortField = signal<SortField>('product_name');
  protected readonly sortDirection = signal<SortDirection>('asc');

  protected readonly filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const field = this.sortField();
    const direction = this.sortDirection();

    return this.products()
      .filter((product) => {
        if (!term) return true;
        return (
          product.product_name?.toLowerCase().includes(term) ||
          product.description?.toLowerCase().includes(term)
        );
      })
      .sort((a, b) => {
        let comparison = 0;

        if (field === 'product_name') {
          comparison = (a.product_name ?? '').localeCompare(b.product_name ?? '');
        } else if (field === 'price') {
          comparison = (a.price ?? 0) - (b.price ?? 0);
        }

        return direction === 'asc' ? comparison : -comparison;
      });
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.isLoading.set(true);

    this.productService
      .getProducts()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (resp) => this.products.set(resp),
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Load Failed',
            text: 'Could not load products. Please try again later.',
          });
        },
      });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  clearSearch(): void {
    this.searchTerm.set('');
  }

  onSortFieldChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortField;
    this.sortField.set(value);
  }

  toggleSortDirection(): void {
    this.sortDirection.update((dir) => (dir === 'asc' ? 'desc' : 'asc'));
  }

  addProduct(): void {
    this.router.navigate(['/product-form']);
  }

  editProduct(product: Product): void {
    this.router.navigate(['/product-form', product.product_id]);
  }

  async removeProduct(product: Product): Promise<void> {
    const result = await Swal.fire({
      title: 'Delete Product?',
      text: `Are you sure you want to delete "${product.product_name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
    });

    if (!result.isConfirmed) {
      return;
    }

    this.productService
      .removeProduct(product.product_id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.products.update((items) =>
            items.filter((item) => item.product_id !== product.product_id)
          );
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Delete Failed',
            text: 'Could not remove the product.',
          });
        },
      });
  }
}

