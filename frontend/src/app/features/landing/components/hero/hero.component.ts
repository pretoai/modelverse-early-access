import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative isolate overflow-hidden bg-white w-full">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-24 sm:pb-32 lg:flex lg:px-8">
        <div class="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div class="mt-4 sm:mt-8">
            <a href="#" class="inline-flex space-x-6">
              <span class="rounded-full bg-blue-600/10 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10">What's new</span>
              <span class="inline-flex items-center space-x-2 text-sm font-medium text-gray-600">
                <span>Just shipped v1.0</span>
                <svg class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
                </svg>
              </span>
            </a>
          </div>
          <h1 class="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Train and Deploy AI Models with Ease
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            ModelVerse simplifies the process of training and deploying AI models. Focus on innovation while we handle the infrastructure.
          </p>
          <div class="mt-10 flex items-center gap-x-6">
            <button
              (click)="onJoinWaitlist()"
              class="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Join Waitlist
            </button>
            <a href="#features" class="text-sm font-semibold leading-6 text-gray-900">
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div class="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div class="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <img
              src="assets/hero-image.png"
              alt="App screenshot"
              width="2432"
              height="1442"
              class="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10"
            />
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      overflow-x: hidden;
    }
  `]
})
export class HeroComponent {
  @Output() joinWaitlist = new EventEmitter<void>();

  onJoinWaitlist(): void {
    this.joinWaitlist.emit();
  }
}
