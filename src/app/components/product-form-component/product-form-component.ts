import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form-component.html',
  styleUrl: './product-form-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  // Bound automatically from route ':id' via withComponentInputBinding()
  readonly id = input<string>();

  readonly isEditMode = computed(() => Boolean(this.id()));
  readonly isLoading = signal(false);
  readonly isSubmitting = signal(false);

  readonly productForm = this.fb.group({
    product_name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required]],
    price: [1, [Validators.required, Validators.min(1), Validators.max(500)]],
  });

  ngOnInit(): void {
    const productId = this.id();
    if (!productId) {
      return;
    }

    this.isLoading.set(true);
    this.productService
      .getProduct(productId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (product) => {
          this.productForm.patchValue({
            product_name: product.product_name,
            description: product.description,
            price: product.price,
          });
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Not Found',
            text: 'Could not load the product for editing.',
          });
          this.router.navigate(['/products']);
        },
      });
  }

  onSubmit(): void {
    if (this.productForm.invalid || this.isSubmitting()) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formValue = this.productForm.getRawValue();
    const productId = this.id();

    const request$ = productId
      ? this.productService.updateProduct({ product_id: productId, ...formValue })
      : this.productService.addProduct(formValue);

    request$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false))
      )
      .subscribe({
        next: () => {
          this.productForm.reset();
          this.router.navigate(['/products']);
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Save Failed',
            text: 'Could not save the product. Please try again.',
          });
        },
      });
  }

  back(): void {
    this.router.navigate(['/products']);
  }
}

