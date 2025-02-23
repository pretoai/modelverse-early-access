import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';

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
    NzModalModule
  ],
  template: `
    <div class="p-6">
      <div class="text-center mb-8">
        <h2 class="text-2xl font-semibold text-gray-900">Join Our Waitlist</h2>
        <p class="mt-2 text-gray-600">Be the first to experience ModelVerse</p>
      </div>

      <form nz-form [formGroup]="waitlistForm" (ngSubmit)="submitForm()" class="space-y-6">
        <nz-form-item>
          <nz-form-label [nzSpan]="24" nzFor="email">Email</nz-form-label>
          <nz-form-control [nzSpan]="24" nzErrorTip="Please enter a valid email">
            <input 
              nz-input 
              id="email"
              formControlName="email"
              placeholder="you@company.com" />
          </nz-form-control>
        </nz-form-item>

        <nz-form-item>
          <nz-form-label [nzSpan]="24" nzFor="role">Role</nz-form-label>
          <nz-form-control [nzSpan]="24" nzErrorTip="Please select your role">
            <nz-select
              id="role"
              formControlName="role"
              nzPlaceHolder="Select your role">
              <nz-option nzValue="engineer" nzLabel="ML Engineer"></nz-option>
              <nz-option nzValue="researcher" nzLabel="ML Researcher"></nz-option>
              <nz-option nzValue="data_scientist" nzLabel="Data Scientist"></nz-option>
              <nz-option nzValue="other" nzLabel="Other"></nz-option>
            </nz-select>
          </nz-form-control>
        </nz-form-item>

        <div class="flex justify-end space-x-4">
          <button 
            nz-button 
            type="button"
            (click)="handleCancel()">
            Cancel
          </button>
          <button 
            nz-button 
            nzType="primary"
            [nzLoading]="isSubmitting"
            [disabled]="!waitlistForm.valid"
            type="submit">
            {{ isSubmitting ? 'Joining...' : 'Join Waitlist' }}
          </button>
        </div>

        <div *ngIf="isSuccess" class="mt-4 text-center text-green-600 font-medium">
          Thanks for joining! We'll be in touch soon.
        </div>
      </form>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    [nz-form] {
      max-width: 100%;
    }

    :host ::ng-deep .ant-modal-content {
      border-radius: 8px;
      overflow: hidden;
    }

    :host ::ng-deep .ant-modal-close {
      color: #6b7280;
    }

    :host ::ng-deep .ant-modal-close:hover {
      color: #374151;
    }
  `]
})
export class WaitlistModalComponent {
  waitlistForm: FormGroup;
  isSubmitting = false;
  isSuccess = false;

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    private modalRef: NzModalRef
  ) {
    this.waitlistForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]]
    });
  }

  submitForm(): void {
    if (this.waitlistForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.isSuccess = true;
        this.message.success('Successfully joined the waitlist!');
        
        // Close modal after a brief delay to show success message
        setTimeout(() => {
          this.modalRef.close(this.waitlistForm.value);
        }, 1500);
      }, 1000);
    } else {
      Object.values(this.waitlistForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsTouched();
        }
      });
    }
  }

  handleCancel(): void {
    this.modalRef.close();
  }
}
