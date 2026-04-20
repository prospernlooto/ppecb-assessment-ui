import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryLookupDto, ProductDto } from '../../models/product.models';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
  form!: FormGroup;
  productId = '';
  product!: ProductDto;
  categories: CategoryLookupDto[] = [];
  selectedImage: File | null = null;
  previewImageUrl: string | null = null;
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id') || '';

    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required]
    });

    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getCategoryLookup().subscribe({
      next: (categories) => {
        this.categories = categories;

        this.productService.getById(this.productId).subscribe({
          next: (product) => {
            this.product = product;

            this.form.patchValue({
              name: product.name,
              description: product.description,
              price: product.price,
              categoryId: product.categoryId
            });

            this.previewImageUrl = product.imagePath
              ? `https://localhost:7211${product.imagePath}`
              : null;

            this.isLoading = false;
          },
          error: (err) => {
            this.errorMessage = err?.error?.message || 'Could not load product.';
            this.isLoading = false;
          }
        });
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Could not load categories.';
        this.isLoading = false;
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files?.[0];
    this.selectedImage = file || null;

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImageUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  submit(): void {
    if (this.form.invalid || !this.product) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.productService.update(this.productId, {
      name: this.form.value.name.trim(),
      description: this.form.value.description?.trim(),
      price: this.form.value.price,
      categoryId: this.form.value.categoryId,
      rowVersion: this.product.rowVersion,
      image: this.selectedImage
    }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Could not update product.';
      }
    });
  }
}