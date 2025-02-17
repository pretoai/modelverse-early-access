import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PerformanceMetric, PerformanceService } from './core/services/performance.service';
import { CommonModule } from '@angular/common';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <main>
      <router-outlet></router-outlet>
    </main>

    <!-- Performance Monitor (Development Only) -->
    @if (!production) {
      <div class="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg max-w-md" 
           *ngIf="showPerformanceMetrics">
        <div class="flex justify-between items-center mb-2">
          <h3 class="font-semibold">Performance Metrics</h3>
          <button (click)="togglePerformanceMetrics()" class="text-gray-500 hover:text-gray-700">
            Hide
          </button>
        </div>
        <div class="space-y-2">
          @for (metric of performanceMetrics; track metric.name) {
            <div class="flex justify-between items-center">
              <span class="text-sm">{{ metric.name }}</span>
              <span [class]="getMetricClass(metric.rating)">
                {{ metric.value.toFixed(2) }}
              </span>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .metric-good { @apply text-green-600; }
    .metric-needs-improvement { @apply text-yellow-600; }
    .metric-poor { @apply text-red-600; }
  `]
})
export class AppComponent implements OnInit {
  production = environment.production;
  showPerformanceMetrics = !environment.production;
  performanceMetrics: PerformanceMetric[] = [];

  constructor(private performanceService: PerformanceService) {}

  ngOnInit() {
    if (!environment.production) {
      this.updateMetrics();
    }
  }

  private updateMetrics() {
    setInterval(() => {
      this.performanceMetrics = this.performanceService.getMetrics();
    }, 1000);
  }

  togglePerformanceMetrics() {
    this.showPerformanceMetrics = !this.showPerformanceMetrics;
  }

  getMetricClass(rating: PerformanceMetric['rating']): string {
    return `metric-${rating}`;
  }
}
