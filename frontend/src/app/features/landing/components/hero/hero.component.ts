import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative overflow-hidden">
      <!-- Background image with gradient overlay -->
      <div class="absolute inset-0">
        <img src="assets/images/hero-bg.jpg" alt="Neural Network" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-900/90 mix-blend-multiply"></div>
      </div>

      <!-- Hero content -->
      <div class="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
            <span class="block">Discover and Deploy</span>
            <span class="block text-blue-200">AI Models with Confidence</span>
          </h1>
          <p class="mt-6 max-w-lg mx-auto text-xl text-blue-100 sm:max-w-3xl">
            Find the perfect AI model for your project. Verified performance, easy testing, and seamless integration.
          </p>
          <div class="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <div class="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
              <button
                (click)="joinWaitlist.emit()"
                class="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-900 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10"
              >
                Join Waitlist
              </button>
              <a
                href="#features"
                class="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md border-blue-100 text-blue-100 hover:border-blue-200 hover:text-blue-200 md:py-4 md:text-lg md:px-10"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom fade effect -->
      <div class="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeroComponent {
  @Output() joinWaitlist = new EventEmitter<void>();
}
