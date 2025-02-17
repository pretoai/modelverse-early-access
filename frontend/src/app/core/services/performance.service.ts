import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

export interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
}

export interface MemoryMetric {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

@Injectable({
  providedIn: 'root'
})
export class PerformanceService {
  private metrics = new BehaviorSubject<Map<string, PerformanceMetric>>(new Map());
  private memoryMetrics = new BehaviorSubject<MemoryMetric | null>(null);

  metrics$ = this.metrics.asObservable();
  memoryMetrics$ = this.memoryMetrics.asObservable();

  constructor() {
    if (environment.features.performance) {
      this.initializePerformanceObserver();
      this.initializeMemoryMonitoring();
      this.initializeNetworkMonitoring();
      this.initializeFrameRateMonitoring();
    }
  }

  private initializePerformanceObserver(): void {
    // Observe paint timing
    this.observePaintTiming();

    // Observe layout shifts
    this.observeLayoutShifts();

    // Observe long tasks
    this.observeLongTasks();

    // Observe resource timing
    this.observeResourceTiming();

    // New observers
    this.observeFirstInputDelay();
    this.observeTimeToInteractive();
    this.observeNavigationTiming();
    this.observeLargestContentfulPaint();
  }

  private initializeMemoryMonitoring(): void {
    if ('memory' in performance) {
      setInterval(() => {
        const memory = (performance as any).memory;
        this.memoryMetrics.next({
          usedJSHeapSize: memory.usedJSHeapSize,
          totalJSHeapSize: memory.totalJSHeapSize,
          jsHeapSizeLimit: memory.jsHeapSizeLimit
        });
      }, 2000);
    }
  }

  private initializeNetworkMonitoring(): void {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      connection.addEventListener('change', () => {
        this.recordMetric('Network Type', 
          this.getNetworkScore(connection.effectiveType),
          this.getNetworkRating(connection.effectiveType)
        );
      });
    }
  }

  private initializeFrameRateMonitoring(): void {
    let lastTime = performance.now();
    let frames = 0;

    const measureFrameRate = () => {
      frames++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frames * 1000) / (currentTime - lastTime));
        this.recordMetric('Frame Rate', fps, this.getFPSRating(fps));
        frames = 0;
        lastTime = currentTime;
      }

      requestAnimationFrame(measureFrameRate);
    };

    requestAnimationFrame(measureFrameRate);
  }

  private observePaintTiming(): void {
    const paintObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.recordMetric(entry.name, entry.startTime, this.getPaintRating(entry));
      }
    });

    paintObserver.observe({ entryTypes: ['paint'] });
  }

  private observeLayoutShifts(): void {
    const layoutObserver = new PerformanceObserver((list) => {
      let cumulativeLayoutShift = 0;
      
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          cumulativeLayoutShift += entry.value;
        }
      }

      this.recordMetric('CLS', cumulativeLayoutShift, this.getCLSRating(cumulativeLayoutShift));
    });

    layoutObserver.observe({ entryTypes: ['layout-shift'] });
  }

  private observeLongTasks(): void {
    const longTaskObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.recordMetric(
          'Long Task',
          entry.duration,
          this.getLongTaskRating(entry.duration)
        );
      }
    });

    longTaskObserver.observe({ entryTypes: ['longtask'] });
  }

  private observeResourceTiming(): void {
    const resourceObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.initiatorType === 'img' || entry.initiatorType === 'fetch') {
          this.recordMetric(
            `Resource Load: ${entry.name}`,
            entry.duration,
            this.getResourceRating(entry.duration)
          );
        }
      }
    });

    resourceObserver.observe({ entryTypes: ['resource'] });
  }

  private observeFirstInputDelay(): void {
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.recordMetric(
          'First Input Delay',
          entry.processingStart - entry.startTime,
          this.getFIDRating(entry.processingStart - entry.startTime)
        );
      }
    });

    fidObserver.observe({ entryTypes: ['first-input'] });
  }

  private observeTimeToInteractive(): void {
    let timeToInteractive: number;

    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      
      if (lastEntry && !timeToInteractive) {
        timeToInteractive = lastEntry.startTime + lastEntry.duration;
        this.recordMetric(
          'Time to Interactive',
          timeToInteractive,
          this.getTTIRating(timeToInteractive)
        );
      }
    });

    observer.observe({ entryTypes: ['longtask'] });
  }

  private observeNavigationTiming(): void {
    const observer = new PerformanceObserver((list) => {
      const navigation = list.getEntries()[0] as PerformanceNavigationTiming;
      
      this.recordMetric(
        'Server Response Time',
        navigation.responseStart - navigation.requestStart,
        this.getServerResponseRating(navigation.responseStart - navigation.requestStart)
      );

      this.recordMetric(
        'DOM Complete',
        navigation.domComplete,
        this.getDOMCompleteRating(navigation.domComplete)
      );
    });

    observer.observe({ entryTypes: ['navigation'] });
  }

  private observeLargestContentfulPaint(): void {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      
      this.recordMetric(
        'Largest Contentful Paint',
        lastEntry.startTime,
        this.getLCPRating(lastEntry.startTime)
      );
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }

  private recordMetric(name: string, value: number, rating: PerformanceMetric['rating']): void {
    this.metrics.next(this.metrics.getValue().set(name, { name, value, rating, timestamp: performance.now() }));

    // Log to console in development
    if (!environment.production) {
      console.log(`Performance Metric - ${name}:`, {
        value: Math.round(value * 100) / 100,
        rating
      });
    }

    // Send to analytics in production
    if (environment.production) {
      this.sendToAnalytics(name, value, rating);
    }
  }

  private getPaintRating(entry: PerformanceEntry): PerformanceMetric['rating'] {
    if (entry.name === 'first-contentful-paint') {
      return entry.startTime < 1000 ? 'good'
        : entry.startTime < 2500 ? 'needs-improvement'
        : 'poor';
    }
    return 'good';
  }

  private getCLSRating(value: number): PerformanceMetric['rating'] {
    return value < 0.1 ? 'good'
      : value < 0.25 ? 'needs-improvement'
      : 'poor';
  }

  private getLongTaskRating(duration: number): PerformanceMetric['rating'] {
    return duration < 50 ? 'good'
      : duration < 100 ? 'needs-improvement'
      : 'poor';
  }

  private getResourceRating(duration: number): PerformanceMetric['rating'] {
    return duration < 1000 ? 'good'
      : duration < 2000 ? 'needs-improvement'
      : 'poor';
  }

  private getFIDRating(value: number): PerformanceMetric['rating'] {
    return value < 100 ? 'good'
      : value < 300 ? 'needs-improvement'
      : 'poor';
  }

  private getTTIRating(value: number): PerformanceMetric['rating'] {
    return value < 3800 ? 'good'
      : value < 7300 ? 'needs-improvement'
      : 'poor';
  }

  private getFPSRating(fps: number): PerformanceMetric['rating'] {
    return fps >= 50 ? 'good'
      : fps >= 30 ? 'needs-improvement'
      : 'poor';
  }

  private getNetworkRating(type: string): PerformanceMetric['rating'] {
    switch (type) {
      case '4g': return 'good';
      case '3g': return 'needs-improvement';
      default: return 'poor';
    }
  }

  private getNetworkScore(type: string): number {
    switch (type) {
      case '4g': return 100;
      case '3g': return 50;
      case '2g': return 25;
      default: return 0;
    }
  }

  private getServerResponseRating(value: number): PerformanceMetric['rating'] {
    return value < 100 ? 'good'
      : value < 300 ? 'needs-improvement'
      : 'poor';
  }

  private getDOMCompleteRating(value: number): PerformanceMetric['rating'] {
    return value < 2000 ? 'good'
      : value < 4000 ? 'needs-improvement'
      : 'poor';
  }

  private getLCPRating(value: number): PerformanceMetric['rating'] {
    return value < 2500 ? 'good'
      : value < 4000 ? 'needs-improvement'
      : 'poor';
  }

  private sendToAnalytics(name: string, value: number, rating: string): void {
    // Implement your analytics sending logic here
    // Example:
    // this.analyticsService.trackPerformance({ name, value, rating });
  }

  getMetrics(): PerformanceMetric[] {
    return Array.from(this.metrics.getValue().values());
  }

  clearMetrics(): void {
    this.metrics.next(new Map());
  }
}
