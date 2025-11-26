import { Injectable } from '@nestjs/common';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
  private products: Product[] = [
    { id: 1, title: "Iphone", price: 1000 }
  ];

  findAll() {
    return this.products;
  }

  create(data: Partial<Product>) {
    const newProduct: Product = {
      id: Date.now(),
      title: data.title ?? "",
      price: data.price ?? 0,
    };

    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, data: Partial<Product>) {
    const index = this.products.findIndex(p => p.id === id);
    this.products[index] = { ...this.products[index], ...data };
    return this.products[index];
  }

  remove(id: number) {
    this.products = this.products.filter(p => p.id !== id);
    return { success: true };
  }
}
