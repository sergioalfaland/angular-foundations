import { computed, Injectable } from '@angular/core';
// import { IProduct } from '../product.model';
import { httpResource, HttpResourceRef } from '@angular/common/http';
import { IProduct } from '../product.model';
// import allProducts from './products.json';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private resource: HttpResourceRef<IProduct[] | undefined> = httpResource(() => '/api/products');

  // getProducts(): IProduct[] {
  getProducts() {
    // return allProducts;
    return computed(() => this.resource.value() ?? []);
  }

}
