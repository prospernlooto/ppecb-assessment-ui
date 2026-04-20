import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import {
  CategoryLookupDto,
  PagedResult,
  ProductDto,
  ProductListItemDto,
  ImportProductsResultDto
} from '../models/product.models';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly baseUrl = `${environment.apiUrl}/products`;
  private readonly categoriesUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getPaged(pageNumber: number): Observable<PagedResult<ProductListItemDto>> {
    return this.http.get<PagedResult<ProductListItemDto>>(`${this.baseUrl}?pageNumber=${pageNumber}`);
  }

  getById(productId: string): Observable<ProductDto> {
    return this.http.get<ProductDto>(`${this.baseUrl}/${productId}`);
  }

  getCategoryLookup(): Observable<CategoryLookupDto[]> {
    return this.http.get<CategoryLookupDto[]>(`${this.categoriesUrl}/lookup`);
  }

  create(payload: {
    name: string;
    description?: string;
    price: number;
    categoryId: string;
    image?: File | null;
  }): Observable<any> {
    const formData = new FormData();
    formData.append('name', payload.name);
    formData.append('description', payload.description || '');
    formData.append('price', payload.price.toString());
    formData.append('categoryId', payload.categoryId);

    if (payload.image) {
      formData.append('image', payload.image);
    }

    return this.http.post(this.baseUrl, formData);
  }

 update(productId: string, payload: {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  rowVersion: string;
  image?: File | null;
}): Observable<any> {
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append('description', payload.description || '');
  formData.append('price', payload.price.toString());
  formData.append('categoryId', payload.categoryId);
  formData.append('rowVersion', payload.rowVersion);

  if (payload.image) {
    formData.append('image', payload.image);
  }

  return this.http.put(`${this.baseUrl}/${productId}`, formData);
}

  delete(productId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${productId}`);
  }

  importProducts(file: File): Observable<ImportProductsResultDto> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ImportProductsResultDto>(`${this.baseUrl}/import`, formData);
  }

  exportProducts(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/export`, {
      responseType: 'blob'
    });
  }
}