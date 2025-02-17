import { Component } from '@angular/core';

interface Step {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-how-it-works',
  template: `
    <div class="bg-gray-50 py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-base font-semibold leading-7 text-primary-600">How It Works</h2>
          <p class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Deploy your ML models in minutes
          </p>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            Follow these simple steps to get your models into production quickly and securely.
          </p>
        </div>

        <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div class="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
            <div *ngFor="let step of steps; let i = index" 
                 class="flex flex-col items-center">
              <div class="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white">
                {{ i + 1 }}
              </div>
              <h3 class="text-lg font-semibold text-gray-900">{{ step.title }}</h3>
              <p class="mt-2 text-center text-gray-600">{{ step.description }}</p>
              <div class="mt-8 rounded-lg bg-white p-4 shadow-lg">
                <img [src]="step.image" [alt]="step.title" class="w-full rounded">
              </div>
            </div>
          </div>
        </div>

        <div class="mt-16 flex justify-center">
          <button (click)="onGetStarted()" class="btn-primary">
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  `
})
export class HowItWorksComponent {
  steps: Step[] = [
    {
      title: 'Connect Your Model',
      description: 'Upload your trained model or connect to your existing ML pipeline.',
      image: 'assets/images/connect-model.png'
    },
    {
      title: 'Configure Deployment',
      description: 'Set up your deployment preferences, scaling rules, and monitoring alerts.',
      image: 'assets/images/configure-deployment.png'
    },
    {
      title: 'Go Live',
      description: 'Deploy your model with a single click and start serving predictions.',
      image: 'assets/images/go-live.png'
    }
  ];

  onGetStarted(): void {
    // Scroll to waitlist form or open modal
    const waitlistButton = document.querySelector('.waitlist-button') as HTMLElement;
    if (waitlistButton) {
      waitlistButton.click();
    }
  }
}
