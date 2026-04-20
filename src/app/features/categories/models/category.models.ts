export interface CategoryDto {
  categoryId: string;
  name: string;
  categoryCode: string;
  isActive: boolean;
  rowVersion: string;
}

export interface CreateCategoryRequest {
  name: string;
  categoryCode: string;
  isActive: boolean;
}

export interface UpdateCategoryRequest {
  name: string;
  categoryCode: string;
  isActive: boolean;
  rowVersion: string;
}