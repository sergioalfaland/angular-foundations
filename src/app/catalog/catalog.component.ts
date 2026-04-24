import { Component, Signal } from '@angular/core';
import { ProductDetailsComponent } from '../product-details/product-details.component';
// import allProducts from '../products.json';
import { ProductsService } from '../products.service';
import { IProduct } from '../../product.model';

@Component({
  selector: 'bot-catalog',
  imports: [ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {
  // products = allProducts;
  // products: IProduct[];
  // products: IProduct[] = [];
  products!: Signal<IProduct[]>;

  constructor(private productService: ProductsService) {
    // this.products = this.productService.getProducts();
  }

  ngOnInit() {
    this.products = this.productService.getProducts();
  }
}
