import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzModalService } from 'ng-zorro-antd/modal';
import { WaitlistModalComponent } from '../../../waitlist/components/waitlist-modal/waitlist-modal.component';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-4xl font-bold tracking-tight text-gray-900">How It Works</h2>
        </div>

        <div class="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <!-- Discover -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="rounded-full bg-blue-100 p-4 w-16 h-16 flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900">1. Discover</h3>
            <p class="mt-2 text-base text-gray-600">Browse our curated collection of AI models</p>
          </div>

          <!-- Compare -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="rounded-full bg-blue-100 p-4 w-16 h-16 flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900">2. Compare</h3>
            <p class="mt-2 text-base text-gray-600">Compare models side by side</p>
          </div>

          <!-- Test -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="rounded-full bg-blue-100 p-4 w-16 h-16 flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900">3. Test</h3>
            <p class="mt-2 text-base text-gray-600">Try models in our sandbox environment</p>
          </div>

          <!-- Implement -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="rounded-full bg-blue-100 p-4 w-16 h-16 flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900">4. Implement</h3>
            <p class="mt-2 text-base text-gray-600">Deploy with confidence using our guides</p>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="mt-20 bg-blue-600 rounded-2xl py-12 px-6 sm:py-16 sm:px-12">
          <div class="text-center">
            <h2 class="text-3xl font-bold tracking-tight text-white">Ready to Find Your Perfect AI Model?</h2>
            <p class="mt-4 text-lg text-blue-100">
              Join our beta program and be among the first to experience the future of AI model discovery.
            </p>
            <button
              (click)="openWaitlistModal()"
              class="mt-8 inline-flex items-center rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-600 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get Early Access
            </button>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HowItWorksComponent {
  constructor(private modalService: NzModalService) {}

  openWaitlistModal(): void {
    const modalConfig = {
      nzContent: WaitlistModalComponent,
      nzFooter: null,
      nzWidth: 520,
      nzCentered: true,
      nzClassName: 'waitlist-modal',
      nzClosable: true,
      nzMaskClosable: true,
      nzWrapClassName: 'vertical-center-modal',
      nzStyle: { top: '20px' },
      nzBodyStyle: { padding: '0' },
      nzMask: true,
      nzMaskStyle: { backgroundColor: 'rgba(0, 0, 0, 0.45)' }
    };

    this.modalService.create(modalConfig);
  }
}
