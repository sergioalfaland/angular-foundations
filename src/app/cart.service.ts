import { Injectable, signal } from '@angular/core';
import { IProduct } from '../product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // cart: IProduct[] = [];
  cart = signal<IProduct[]>([]);

  constructor() { }

  addToCart(product: IProduct) {
    // this.cart.push(product);
    this.cart.update((c) => [...c, product]);
  }

  removeFromCart(product: IProduct) {
    // this.cart = this.cart.filter(p => p.id !== product.id);
    this.cart.update((c) => c.filter((p) => p.id !== product.id));
  }
}
