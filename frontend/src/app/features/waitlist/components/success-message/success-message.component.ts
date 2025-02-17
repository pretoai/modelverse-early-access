import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzResultModule } from 'ng-zorro-antd/result';

@Component({
  selector: 'app-success-message',
  standalone: true,
  imports: [
    CommonModule,
    NzResultModule
  ],
  template: `
    <nz-result
      nzStatus="success"
      nzTitle="Successfully Joined Waitlist!"
      [nzSubTitle]="subTitle">
      <div nz-result-content>
        <div class="text-center text-gray-600">
          <p class="mb-4">
            We've sent a verification email to <strong>{{ email }}</strong>.
            Please check your inbox and click the verification link to complete the process.
          </p>
          <p class="text-sm">
            If you don't see the email, please check your spam folder.
            The verification link will expire in 1 hour.
          </p>
        </div>
      </div>
    </nz-result>
  `
})
export class SuccessMessageComponent {
  @Input() email: string | null = null;

  get subTitle(): string {
    return `Thank you for your interest in Cascade! We'll keep you updated on our progress.`;
  }
}
