import { Component, input, output, effect, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductForm {
  product = input<Product | null>(null);
  close = output<void>();
  productSaved = output<Product>();

  form: FormGroup;
  isSubmitting = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService
  ) {
    this.form = this.createForm();
    
    effect(() => {
      const editingProduct = this.product();
      if (editingProduct) {
        this.form.patchValue(editingProduct);
      } else {
        this.form.reset();
      }
    });
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isSubmitting = true;
    this.error = null;

    const formValue = this.form.value;
    const productId = this.product()?.id;

    const request = productId
      ? this.productService.updateProduct(productId, formValue)
      : this.productService.createProduct(formValue);

    request.subscribe({
      next: (product: Product) => {
        this.isSubmitting = false;
        this.productSaved.emit(product);
      },
      error: (err: any) => {
        console.error('Error saving product:', err);
        this.error = 'Failed to save product. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.close.emit();
  }
}
