import { Component, signal } from '@angular/core';
import { IProduct } from '../../product.model';
// import allProducts from '../products.json';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-cart',
  imports: [CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  // cartItems: IProduct[] = [allProducts[1], allProducts[2]];
  // cartItems: IProduct[];
  cartItems = signal<IProduct[]>([]);

  constructor(private cartService: CartService) {
    this.cartItems = cartService.cart;
  }
}
