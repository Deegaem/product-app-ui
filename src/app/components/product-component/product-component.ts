// product-component.ts
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../Models/product';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe],
  templateUrl: './product-component.html',
  styleUrl: './product-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent {
  readonly product = input.required<Product>();
  readonly editProductEvent = output<Product>();
  readonly removeProductEvent = output<Product>();

  editProduct(): void {
    this.editProductEvent.emit(this.product());
  }

  removeProduct(): void {
    this.removeProductEvent.emit(this.product());
  }
}

