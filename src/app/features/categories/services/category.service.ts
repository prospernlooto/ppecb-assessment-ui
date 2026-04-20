import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import {
  CategoryDto,
  CreateCategoryRequest,
  UpdateCategoryRequest
} from '../models/category.models';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly baseUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<CategoryDto[]> {
    return this.http.get<CategoryDto[]>(this.baseUrl);
  }

  getById(categoryId: string): Observable<CategoryDto> {
    return this.http.get<CategoryDto>(`${this.baseUrl}/${categoryId}`);
  }

  create(payload: CreateCategoryRequest): Observable<any> {
    return this.http.post(this.baseUrl, payload);
  }

  update(categoryId: string, payload: UpdateCategoryRequest): Observable<any> {
    return this.http.put(`${this.baseUrl}/${categoryId}`, payload);
  }
}