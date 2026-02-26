import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { ProductForm } from './product-form/product-form';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [CommonModule, ProductForm],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);
  showForm = signal(false);
  editingProduct = signal<Product | null>(null);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.error.set(null);
    this.productService.getAllProducts().subscribe({
      next: (data: Product[]) => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error loading products:', err);
        this.error.set('Failed to load products');
        this.isLoading.set(false);
      }
    });
  }

  openAddForm(): void {
    this.editingProduct.set(null);
    this.showForm.set(true);
  }

  editProduct(product: Product): void {
    this.editingProduct.set(product);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingProduct.set(null);
  }

  onProductSaved(product: Product): void {
    const editingId = this.editingProduct()?.id;
    
    if (editingId) {
      // Update existing product
      const updatedProducts = this.products().map(p =>
        p.id === editingId ? product : p
      );
      this.products.set(updatedProducts);
    } else {
      // Add new product
      this.products.set([...this.products(), product]);
    }
    
    this.closeForm();
  }

  deleteProduct(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products.set(this.products().filter(p => p.id !== id));
        },
        error: (err: any) => {
          console.error('Error deleting product:', err);
          this.error.set('Failed to delete product');
        }
      });
    }
  }
}