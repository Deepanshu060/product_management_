import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  pid: number;
  pname: string;
  price: number;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'assets/db.json';

  private productList = new BehaviorSubject<Product[]>([]);
  products$ = this.productList.asObservable();

  private loaded = false;

  constructor(private http: HttpClient) {}

  loadProducts() {
    if (this.loaded) return;

    this.http.get<Product[]>(this.url).subscribe(data => {
      this.productList.next(data);
      this.loaded = true;
    });
  }

  deleteProduct(pid: number) {
    const updated = this.productList.value.filter(p => p.pid !== pid);
    this.productList.next(updated);
  }
}