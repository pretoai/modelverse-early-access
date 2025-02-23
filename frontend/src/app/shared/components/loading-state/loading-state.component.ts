import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-loading-state',
  template: `
    <div class="flex items-center justify-center" [class.overlay]="overlay">
      <div class="relative">
        <!-- Primary spinner -->
        <div class="w-12 h-12 rounded-full animate-spin
                    border-4 border-solid border-primary-500 border-t-transparent">
        </div>
        
        <!-- Secondary spinner (opposite direction) -->
        <div class="w-8 h-8 rounded-full animate-spin-reverse
                    border-4 border-solid border-primary-300 border-t-transparent
                    absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        </div>
      </div>
      
      <div *ngIf="message" class="ml-4 text-gray-600">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    @keyframes spin-reverse {
      from {
        transform: rotate(360deg);
      }
      to {
        transform: rotate(0deg);
      }
    }

    .animate-spin-reverse {
      animation: spin-reverse 1s linear infinite;
    }
  `],
  imports: [
    CommonModule,
    NzSpinModule
  ]
})
export class LoadingStateComponent {
  @Input() message?: string;
  @Input() overlay = false;
}
