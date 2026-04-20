export interface ProductDto {
  productId: string;
  productCode: string;
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  categoryName: string;
  imagePath?: string;
  rowVersion: string;
}

export interface ProductListItemDto {
  productId: string;
  productCode: string;
  name: string;
  price: number;
  categoryName: string;
  imagePath?: string;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
}

export interface UpdateProductRequest {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  rowVersion: string;
}

export interface PagedResult<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ImportProductsResultDto {
  totalRows: number;
  importedCount: number;
  errors: string[];
}

export interface CategoryLookupDto {
  categoryId: string;
  name: string;
}