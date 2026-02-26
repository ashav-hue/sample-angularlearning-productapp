import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { Product } from '../models/product';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:8080/api/products';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllProducts', () => {
    it('should fetch all products', () => {
      const mockProducts: Product[] = [
        { id: 1, name: 'Product 1', description: 'Desc 1', price: 10 },
        { id: 2, name: 'Product 2', description: 'Desc 2', price: 20 }
      ];

      service.getAllProducts().subscribe(products => {
        expect(products).toEqual(mockProducts);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockProducts);
    });
  });

  describe('getProductById', () => {
    it('should fetch a product by id', () => {
      const mockProduct: Product = {
        id: 1,
        name: 'Product 1',
        description: 'Desc 1',
        price: 10
      };

      service.getProductById(1).subscribe(product => {
        expect(product).toEqual(mockProduct);
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockProduct);
    });
  });

  describe('createProduct', () => {
    it('should create a new product', () => {
      const newProduct: Omit<Product, 'id'> = {
        name: 'New Product',
        description: 'New Description',
        price: 30
      };

      const mockCreatedProduct: Product = {
        id: 3,
        ...newProduct
      };

      service.createProduct(newProduct).subscribe(product => {
        expect(product).toEqual(mockCreatedProduct);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newProduct);
      req.flush(mockCreatedProduct);
    });
  });

  describe('updateProduct', () => {
    it('should update an existing product', () => {
      const updatedProduct: Omit<Product, 'id'> = {
        name: 'Updated Product',
        description: 'Updated Description',
        price: 25
      };

      const mockUpdatedProduct: Product = {
        id: 1,
        ...updatedProduct
      };

      service.updateProduct(1, updatedProduct).subscribe(product => {
        expect(product).toEqual(mockUpdatedProduct);
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedProduct);
      req.flush(mockUpdatedProduct);
    });
  });

  describe('deleteProduct', () => {
    it('should delete a product', () => {
      service.deleteProduct(1).subscribe(() => {
        expect(true).toBe(true);
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});
