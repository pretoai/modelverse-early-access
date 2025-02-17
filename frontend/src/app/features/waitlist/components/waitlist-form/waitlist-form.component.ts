import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-waitlist-form',
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
      <div class="space-y-2">
        <label for="email" class="block text-sm font-medium text-gray-700">
          Email address
        </label>
        <input
          id="email"
          type="email"
          formControlName="email"
          class="input-field w-full"
          [class.border-red-500]="isFieldInvalid('email')"
          placeholder="you@company.com"
        />
        <div *ngIf="isFieldInvalid('email')" class="text-sm text-red-600">
          Please enter a valid email address
        </div>
      </div>

      <div class="space-y-2">
        <label for="businessRole" class="block text-sm font-medium text-gray-700">
          What best describes your role?
        </label>
        <nz-select
          id="businessRole"
          formControlName="businessRole"
          class="w-full"
          [class.border-red-500]="isFieldInvalid('businessRole')"
          nzPlaceHolder="Select your role">
          <nz-option nzValue="engineer" nzLabel="ML Engineer"></nz-option>
          <nz-option nzValue="scientist" nzLabel="Data Scientist"></nz-option>
          <nz-option nzValue="manager" nzLabel="Engineering Manager"></nz-option>
          <nz-option nzValue="executive" nzLabel="Executive"></nz-option>
          <nz-option nzValue="other" nzLabel="Other"></nz-option>
        </nz-select>
        <div *ngIf="isFieldInvalid('businessRole')" class="text-sm text-red-600">
          Please select your role
        </div>
      </div>

      <button
        type="submit"
        class="btn-primary w-full"
        [disabled]="form.invalid || form.disabled">
        Join Waitlist
      </button>
    </form>
  `,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzSelectModule,
    NzModalModule,
    NzMessageModule,
    NzSpinModule
  ]
})
export class WaitlistFormComponent {
  @Output() formSubmitted = new EventEmitter<{ email: string; businessRole: string }>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      businessRole: ['', Validators.required]
    });
  }

  isFieldInvalid(field: string): boolean {
    const formControl = this.form.get(field);
    return formControl ? (formControl.invalid && formControl.touched) : false;
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmitted.emit(this.form.value);
      this.form.disable();
    } else {
      Object.keys(this.form.controls).forEach(key => {
        const control = this.form.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }
}
