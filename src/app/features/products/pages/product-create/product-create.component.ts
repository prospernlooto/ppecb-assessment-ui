import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryLookupDto } from '../../models/product.models';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent implements OnInit {
  form!: FormGroup;
  categories: CategoryLookupDto[] = [];
  selectedImage: File | null = null;
  isLoadingCategories = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required]
    });

    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoadingCategories = true;

    this.productService.getCategoryLookup().subscribe({
      next: (data) => {
        this.categories = data;
        this.isLoadingCategories = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Could not load categories.';
        this.isLoadingCategories = false;
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files?.[0];
    this.selectedImage = file || null;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.productService.create({
      name: this.form.value.name.trim(),
      description: this.form.value.description?.trim(),
      price: this.form.value.price,
      categoryId: this.form.value.categoryId,
      image: this.selectedImage
    }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Could not create product.';
      }
    });
  }
}