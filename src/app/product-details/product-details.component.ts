import { Component, signal, input } from '@angular/core';
import { IProduct } from '../../product.model';
import { CurrencyPipe, NgClass } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-product-details',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  product = input.required<IProduct>();
  availableInventory = signal(3);

  constructor(private cartService: CartService) {}

  // constructor() {
  //   this.product = {
  //     id: 1,
  //     name: 'Robo Vacuum',
  //     description: 'A high-tech vacuum cleaner that can navigate your home and clean your floors with ease.',
  //     price: 299.99,
  //     imageName: 'head-friendly.png',
  //     category: 'Home Appliances',
  //     discount: 10
  //   };
  // }

  getImageUrl(product: IProduct) {
    //return `/images/robot-parts/${product.imageName}`;
    return '/images/robot-parts/' + product.imageName;
  }

  //addToCart(product: IProduct, event: MouseEvent) {
  addToCart(event: MouseEvent) {
    setTimeout(() =>  this.availableInventory.update((a) => a - 1), 100);
    //product.name += ' (Added to cart)';
    //console.log(event);
    this.cartService.addToCart(this.product());
  }

  getPriceClasses() {
    return { 'strikethrough': this.product().discount > 0, 'another-class': true };
  }
}
