import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzIconModule } from 'ng-zorro-antd/icon';

interface Role {
  value: string;
  label: string;
}

@Component({
  selector: 'app-waitlist-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzSelectModule,
    NzSpinModule,
    NzIconModule
  ],
  template: `
    <div class="p-6">
      <ng-container *ngIf="!isSuccess; else successTpl">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-semibold text-gray-900">Join Our Waitlist</h2>
          <p class="mt-2 text-gray-600">Be the first to experience ModelVerse</p>
        </div>

        <form nz-form [formGroup]="waitlistForm" (ngSubmit)="submitForm()" class="space-y-6">
          <nz-form-item>
            <nz-form-control [nzErrorTip]="emailErrorTpl">
              <input 
                nz-input 
                formControlName="email" 
                placeholder="Enter your email"
              />
              <ng-template #emailErrorTpl let-control>
                <ng-container *ngIf="control.hasError('required')">
                  Please input your email!
                </ng-container>
                <ng-container *ngIf="control.hasError('email')">
                  Please enter a valid email address!
                </ng-container>
              </ng-template>
            </nz-form-control>
          </nz-form-item>

          <nz-form-item>
            <nz-form-control [nzErrorTip]="'Please select your role'">
              <nz-select 
                formControlName="role" 
                nzPlaceHolder="Select your role"
                nzShowSearch=true
              >
                <nz-option *ngFor="let role of roles" [nzValue]="role.value" [nzLabel]="role.label"></nz-option>
              </nz-select>
            </nz-form-control>
          </nz-form-item>

          <div class="flex justify-end space-x-4">
            <button 
              nz-button 
              type="button" 
              (click)="handleCancel()"

            >
              Cancel
            </button>
            <button 
              nz-button 
              nzType="primary" 
              type="submit"
              [nzLoading]="isSubmitting"
            >
              Join Waitlist
            </button>
          </div>
        </form>
      </ng-container>

      <ng-template #successTpl>
        <div class="text-center py-8">
          <i nz-icon nzType="check-circle" nzTheme="twotone" class="text-5xl"></i>
          <h3 class="text-2xl font-semibold mt-4 text-gray-900">Thank You!</h3>
          <p class="mt-2 text-gray-600">
            You've been added to our waitlist. We'll notify you when we launch!
          </p>
          <button 
            nz-button 
            nzType="primary" 
            class="mt-6"
            (click)="handleCancel()"
          >
            Close
          </button>
        </div>
      </ng-template>
    </div>
  `
})
export class WaitlistModalComponent {
  waitlistForm: FormGroup;
  isSubmitting = false;
  isSuccess = false;
  
  // Hardcoded roles with "Other" option
  roles: Role[] = [
    { value: 'developer', label: 'Developer' },
    { value: 'data_scientist', label: 'Data Scientist' },
    { value: 'researcher', label: 'Researcher' },
    { value: 'business', label: 'Business Professional' },
    { value: 'student', label: 'Student' },
    { value: 'engineer', label: 'Engineer' },
    { value: 'product_manager', label: 'Product Manager' },
    { value: 'designer', label: 'Designer' },
    { value: 'other', label: 'Other' }
  ];

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    private modalRef: NzModalRef
  ) {
    // Initialize form controls properly
    this.waitlistForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]]
    });
  }

  submitForm() {
    if (this.waitlistForm.valid) {
      try {
        this.isSubmitting = true;
        // Disable form controls when submitting
        this.waitlistForm.disable();
        
        // TODO: Replace with your actual API call
        setTimeout(() => {
          this.isSuccess = true;
          this.message.success('Successfully joined the waitlist!');
          this.isSubmitting = false;
          // No need to re-enable since we're showing success screen
        }, 1000); // Simulated API call
        
      } catch (error) {
        this.message.error('Failed to join waitlist. Please try again.');
        this.isSubmitting = false;
        this.waitlistForm.enable();
      }
    } else {
      Object.values(this.waitlistForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsTouched();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  handleCancel(): void {
    this.modalRef.close();
  }
  
  // Helper methods to properly handle form state
  private disableForm(): void {
    this.waitlistForm.disable();
  }
  
  private enableForm(): void {
    this.waitlistForm.enable();
  }
}