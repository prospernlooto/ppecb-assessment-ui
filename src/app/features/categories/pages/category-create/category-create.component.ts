import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-create',
  templateUrl: './category-create.component.html',
  styleUrls: ['./category-create.component.css']
})
export class CategoryCreateComponent implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(150)]],
      categoryCode: ['', [Validators.required, this.categoryCodeValidator]],
      isActive: [true]
    });
  }

  categoryCodeValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value || '').toUpperCase().trim();
    const regex = /^[A-Z]{3}[0-9]{3}$/;
    return regex.test(value) ? null : { invalidCategoryCode: true };
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const payload = {
      name: this.form.value.name.trim(),
      categoryCode: this.form.value.categoryCode.toUpperCase().trim(),
      isActive: this.form.value.isActive
    };

    this.categoryService.create(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/categories']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Could not create category.';
      }
    });
  }
}