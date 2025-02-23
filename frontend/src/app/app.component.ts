import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { PerformanceMetric, PerformanceService } from './core/services/performance.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="relative overflow-x-hidden">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      overflow-x: hidden;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    main {
      flex: 1;
    }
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
