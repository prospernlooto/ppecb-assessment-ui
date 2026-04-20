import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryDto } from '../../models/category.models';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-edit',
  templateUrl: './category-edit.component.html',
  styleUrls: ['./category-edit.component.css']
})
export class CategoryEditComponent implements OnInit {
  form!: FormGroup;
  categoryId = '';
  category!: CategoryDto;
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.categoryId = this.route.snapshot.paramMap.get('id') || '';

    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(150)]],
      categoryCode: ['', [Validators.required, this.categoryCodeValidator]],
      isActive: [true]
    });

    this.loadCategory();
  }

  categoryCodeValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value || '').toUpperCase().trim();
    const regex = /^[A-Z]{3}[0-9]{3}$/;
    return regex.test(value) ? null : { invalidCategoryCode: true };
  }

  loadCategory(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.categoryService.getById(this.categoryId).subscribe({
      next: (data) => {
        this.category = data;
        this.form.patchValue({
          name: data.name,
          categoryCode: data.categoryCode,
          isActive: data.isActive
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Could not load category.';
        this.isLoading = false;
      }
    });
  }

  submit(): void {
    if (this.form.invalid || !this.category) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const payload = {
      name: this.form.value.name.trim(),
      categoryCode: this.form.value.categoryCode.toUpperCase().trim(),
      isActive: this.form.value.isActive,
      rowVersion: this.category.rowVersion
    };

    this.categoryService.update(this.categoryId, payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/categories']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Could not update category.';
      }
    });
  }
}