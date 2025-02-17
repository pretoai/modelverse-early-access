import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <div class="relative isolate overflow-hidden bg-white">
      <div class="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div class="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div class="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" class="inline-flex space-x-6">
              <span class="rounded-full bg-primary-500/10 px-3 py-1 text-sm font-semibold leading-6 text-primary-500 ring-1 ring-inset ring-primary-500/20">
                What's new
              </span>
              <span class="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-600">
                <span>Just shipped v1.0</span>
                <svg class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
                </svg>
              </span>
            </a>
          </div>
          <h1 class="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Deploy your models with confidence
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            Cascade helps you deploy, monitor, and scale your machine learning models in production with ease.
            Join our waitlist to be among the first to experience the future of ML deployment.
          </p>
          <div class="mt-10 flex items-center gap-x-6">
            <button 
              class="btn-primary"
              (click)="joinWaitlist.emit()">
              Join the waitlist
            </button>
            <a href="#features" class="text-sm font-semibold leading-6 text-gray-900">
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div class="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div class="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <img 
              src="assets/images/hero-screenshot.png" 
              alt="App screenshot" 
              width="2432" 
              height="1442" 
              class="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10">
          </div>
        </div>
      </div>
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
