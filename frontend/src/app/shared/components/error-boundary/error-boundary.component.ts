import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-error-boundary',
  template: `
    <div class="rounded-lg bg-red-50 p-6" *ngIf="error">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <!-- Error Icon -->
          <svg class="h-6 w-6 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        
        <div class="ml-4">
          <h3 class="text-lg font-medium text-red-800">
            {{ title }}
          </h3>
          <p class="mt-2 text-red-700">
            {{ message }}
          </p>
          
          <!-- Technical Details (for development) -->
          <div *ngIf="showDetails && details" class="mt-4">
            <button 
              (click)="isExpanded = !isExpanded"
              class="text-red-700 underline text-sm">
              {{ isExpanded ? 'Hide' : 'Show' }} Technical Details
            </button>
            <pre *ngIf="isExpanded" class="mt-2 text-sm bg-red-100 p-4 rounded overflow-auto">
              {{ details }}
            </pre>
          </div>

          <!-- Action Buttons -->
          <div class="mt-4 flex gap-4">
            <button 
              *ngIf="showRetry"
              (click)="retry.emit()"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Try Again
            </button>
            
            <button 
              *ngIf="showReset"
              (click)="reset.emit()"
              class="inline-flex items-center px-4 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [
    CommonModule
  ]
  
})
export class ErrorBoundaryComponent {
  @Input() error: Error | null = null;
  @Input() title = 'Something went wrong';
  @Input() message = 'An error occurred while processing your request.';
  @Input() details?: string;
  @Input() showDetails = false;
  @Input() showRetry = true;
  @Input() showReset = false;

  @Output() retry = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  isExpanded = false;
}
