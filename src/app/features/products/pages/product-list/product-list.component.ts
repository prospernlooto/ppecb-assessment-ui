import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { PagedResult, ProductListItemDto, ImportProductsResultDto } from '../../models/product.models';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  items: ProductListItemDto[] = [];
  pageNumber = 1;
  totalPages = 0;
  totalCount = 0;
  isLoading = false;
  errorMessage = '';
  importErrors: string[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    if (page < 1) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.importErrors = [];

    this.productService.getPaged(page).subscribe({
      next: (result: PagedResult<ProductListItemDto>) => {
        this.items = result.items;
        this.pageNumber = result.pageNumber;
        this.totalPages = result.totalPages;
        this.totalCount = result.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Could not load products.';
        this.isLoading = false;
      }
    });
  }

  delete(productId: string): void {
    const confirmed = confirm('Are you sure you want to delete this product?');
    if (!confirmed) return;

    this.productService.delete(productId).subscribe({
      next: () => {
        if (this.items.length === 1 && this.pageNumber > 1) {
          this.loadPage(this.pageNumber - 1);
        } else {
          this.loadPage(this.pageNumber);
        }
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Could not delete product.';
      }
    });
  }

  onImportSelected(event: any): void {
    const file = event.target.files?.[0];
    if (!file) return;

    this.errorMessage = '';
    this.importErrors = [];

    this.productService.importProducts(file).subscribe({
      next: (result: ImportProductsResultDto) => {
        this.importErrors = result.errors || [];
        alert(`Import complete. Imported: ${result.importedCount}. Errors: ${this.importErrors.length}.`);
        this.loadPage(this.pageNumber);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Import failed.';
      }
    });

    event.target.value = null;
  }

  exportProducts(): void {
    this.productService.exportProducts().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'products.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        this.errorMessage = 'Export failed.';
      }
    });
  }

  previousPage(): void {
    if (this.pageNumber > 1) {
      this.loadPage(this.pageNumber - 1);
    }
  }

  nextPage(): void {
    if (this.pageNumber < this.totalPages) {
      this.loadPage(this.pageNumber + 1);
    }
  }
  onImageError(event: any): void {
  event.target.style.display = 'none';
}
}