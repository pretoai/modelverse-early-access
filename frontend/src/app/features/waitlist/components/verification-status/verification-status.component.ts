import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { WaitlistService } from '../../services/waitlist.service';

@Component({
  selector: 'app-verification-status',
  standalone: true,
  imports: [
    CommonModule,
    NzResultModule,
    NzSpinModule,
    NzButtonModule
  ],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        @if (loading) {
          <div class="flex justify-center">
            <nz-spin nzSize="large"></nz-spin>
          </div>
        } @else if (error) {
          <nz-result
            nzStatus="error"
            [nzTitle]="error"
            nzSubTitle="Please try again or contact support if the problem persists.">
            <div nz-result-extra>
              <button nz-button nzType="primary" (click)="retryVerification()">
                Try Again
              </button>
            </div>
          </nz-result>
        } @else if (verified) {
          <nz-result
            nzStatus="success"
            nzTitle="Email Verified Successfully!"
            nzSubTitle="Thank you for joining our waitlist. We'll keep you updated on our progress.">
            <div nz-result-extra>
              <button nz-button nzType="primary" routerLink="/">
                Return Home
              </button>
            </div>
          </nz-result>
        } @else {
          <nz-result
            nzStatus="info"
            nzTitle="Verifying your email..."
            nzSubTitle="Please wait while we verify your email address.">
          </nz-result>
        }
      </div>
    </div>
  `
})
export class VerificationStatusComponent implements OnInit {
  loading = true;
  error: string | null = null;
  verified = false;
  private token: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private waitlistService: WaitlistService
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token');
    if (!this.token) {
      this.error = 'Invalid verification link';
      this.loading = false;
      return;
    }
    this.verifyEmail();
  }

  verifyEmail(): void {
    if (!this.token) return;
    
    this.loading = true;
    this.error = null;
    
    this.waitlistService.verifyToken(this.token).subscribe({
      next: (response) => {
        this.verified = response.status === 'verified';
        this.loading = false;
      },
      error: (error) => {
        this.error = error.error?.message || 'Verification failed';
        this.loading = false;
      }
    });
  }

  retryVerification(): void {
    this.verifyEmail();
  }
}
