import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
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
export class ProductFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  readonly isSubmitting = signal(false);

  readonly productForm = this.fb.group({
    product_name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required]],
    price: [1, [Validators.required, Validators.min(1), Validators.max(500)]],
  });

  onSubmit(): void {
    if (this.productForm.invalid || this.isSubmitting()) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    this.productService
      .addProduct(this.productForm.getRawValue())
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.productForm.reset();
          this.router.navigate(['/products']);
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Could not save the product. Please try again.',
          });
        },
      });
  }

  back(): void {
    this.router.navigate(['/products']);
  }
}
