import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-verification-status',
  standalone: true,
  imports: [
    CommonModule,
    NzResultModule,
    NzButtonModule,
    NzSpinModule
  ],
  template: `
    <div class="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div class="w-full max-w-md">
        <ng-container *ngIf="isLoading">
          <div class="text-center">
            <nz-spin nzSize="large"></nz-spin>
            <p class="mt-4 text-gray-600">Verifying your email...</p>
          </div>
        </ng-container>

        <ng-container *ngIf="!isLoading">
          <div class="bg-white rounded-lg shadow-lg p-8 text-center">
            <div class="mb-6">
              <div [class]="isVerified ? 'text-blue-600' : 'text-red-600'" class="text-5xl mb-4">
                <i class="fas" [class]="isVerified ? 'fa-check-circle' : 'fa-times-circle'"></i>
              </div>
              <h2 class="text-2xl font-bold mb-2">
                {{ isVerified ? 'Email Verified!' : 'Verification Failed' }}
              </h2>
              <p class="text-gray-600">
                {{ isVerified ? 'Thank you for verifying your email.' : 'Sorry, we could not verify your email.' }}
              </p>
            </div>
            <button
              (click)="goToHome()"
              class="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
            >
              Back to Home
            </button>
          </div>
        </ng-container>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class VerificationStatusComponent implements OnInit {
  isLoading = true;
  isVerified = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (token) {
      // Simulate verification process
      setTimeout(() => {
        this.isLoading = false;
        this.isVerified = true;
      }, 2000);
    } else {
      this.isLoading = false;
      this.isVerified = false;
    }
  }

  goToHome() {
    this.router.navigate(['/']);
  }
}
