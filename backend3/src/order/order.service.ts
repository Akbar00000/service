import { Injectable } from '@nestjs/common';
import { Order } from './order.entity';

@Injectable()
export class OrderService {
  private orders: Order[] = [
    { id: 1, productId: 1, quantity: 2 }
  ];

  findAll() {
    return this.orders;
  }

  create(data: Partial<Order>) {
    const newOrder: Order = {
      id: Date.now(),
      productId: data.productId ?? 0,
      quantity: data.quantity ?? 1,
    };

    this.orders.push(newOrder);
    return newOrder;
  }

  update(id: number, data: Partial<Order>) {
    const index = this.orders.findIndex(o => o.id === id);
    this.orders[index] = { ...this.orders[index], ...data };
    return this.orders[index];
  }

  remove(id: number) {
    this.orders = this.orders.filter(o => o.id !== id);
    return { success: true };
  }
}
