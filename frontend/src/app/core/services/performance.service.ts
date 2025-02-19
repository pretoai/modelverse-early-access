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

interface LayoutShiftEntry extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

interface ResourceEntry extends PerformanceEntry {
  initiatorType: string;
}

interface FirstInputEntry extends PerformanceEntry {
  processingStart: number;
  startTime: number;
}

interface NavigationEntry extends PerformanceEntry {
  responseStart: number;
  requestStart: number;
  domComplete: number;
}

interface LargestContentfulPaintEntry extends PerformanceEntry {
  renderTime: number;
  loadTime: number;
  size: number;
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

  private observeLayoutShifts(): void {
    if (!PerformanceObserver.supportedEntryTypes.includes('layout-shift')) {
      return;
    }

    let cumulativeLayoutShift = 0;

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as LayoutShiftEntry[]) {
        if (!entry.hadRecentInput) {
          cumulativeLayoutShift += entry.value;
          this.updateMetric('CLS', {
            name: 'Cumulative Layout Shift',
            value: cumulativeLayoutShift,
            rating: this.getCLSRating(cumulativeLayoutShift),
            timestamp: Date.now()
          });
        }
      }
    });

    observer.observe({ entryTypes: ['layout-shift'] });
  }

  private observeResourceTiming(): void {
    if (!PerformanceObserver.supportedEntryTypes.includes('resource')) {
      return;
    }

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as ResourceEntry[]) {
        if (entry.initiatorType === 'img' || entry.initiatorType === 'fetch') {
          this.updateMetric(`Resource-${entry.name}`, {
            name: `Resource Timing - ${entry.initiatorType}`,
            value: entry.duration,
            rating: this.getResourceTimingRating(entry.duration),
            timestamp: Date.now()
          });
        }
      }
    });

    observer.observe({ entryTypes: ['resource'] });
  }

  private observeFirstInputDelay(): void {
    if (!PerformanceObserver.supportedEntryTypes.includes('first-input')) {
      return;
    }

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as FirstInputEntry[]) {
        const firstInputDelay = Math.max(
          entry.processingStart - entry.startTime,
          0
        );

        this.updateMetric('FID', {
          name: 'First Input Delay',
          value: firstInputDelay,
          rating: this.getFIDRating(entry.processingStart - entry.startTime),
          timestamp: Date.now()
        });
      }
    });

    observer.observe({ entryTypes: ['first-input'] });
  }

  private observeTimeToInteractive(): void {
    let timeToInteractive: number;

    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      
      if (lastEntry && !timeToInteractive) {
        timeToInteractive = lastEntry.startTime + lastEntry.duration;
        this.updateMetric(
          'TTI',
          {
            name: 'Time to Interactive',
            value: timeToInteractive,
            rating: this.getTTIRating(timeToInteractive),
            timestamp: Date.now()
          }
        );
      }
    });

    observer.observe({ entryTypes: ['longtask'] });
  }

  private observeNavigationTiming(): void {
    const observer = new PerformanceObserver((list) => {
      const navigation = list.getEntries()[0] as NavigationEntry;
      
      this.updateMetric(
        'Server Response Time',
        {
          name: 'Server Response Time',
          value: navigation.responseStart - navigation.requestStart,
          rating: this.getServerResponseRating(navigation.responseStart - navigation.requestStart),
          timestamp: Date.now()
        }
      );

      this.updateMetric(
        'DOM Complete',
        {
          name: 'DOM Complete',
          value: navigation.domComplete,
          rating: this.getDOMCompleteRating(navigation.domComplete),
          timestamp: Date.now()
        }
      );
    });

    observer.observe({ entryTypes: ['navigation'] });
  }

  private observeLargestContentfulPaint(): void {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as LargestContentfulPaintEntry;
      
      this.updateMetric(
        'Largest Contentful Paint',
        {
          name: 'Largest Contentful Paint',
          value: lastEntry.renderTime,
          rating: this.getLCPRating(lastEntry.renderTime),
          timestamp: Date.now()
        }
      );
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }

  private updateMetric(key: string, metric: PerformanceMetric): void {
    const currentMetrics = this.metrics.value;
    currentMetrics.set(key, metric);
    this.metrics.next(currentMetrics);
  }

  private getCLSRating(cls: number): 'good' | 'needs-improvement' | 'poor' {
    if (cls <= 0.1) return 'good';
    if (cls <= 0.25) return 'needs-improvement';
    return 'poor';
  }

  private getFIDRating(fid: number): 'good' | 'needs-improvement' | 'poor' {
    if (fid <= 100) return 'good';
    if (fid <= 300) return 'needs-improvement';
    return 'poor';
  }

  private getResourceTimingRating(duration: number): 'good' | 'needs-improvement' | 'poor' {
    if (duration <= 1000) return 'good';
    if (duration <= 3000) return 'needs-improvement';
    return 'poor';
  }

  private getTTIRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 3800) return 'good';
    if (value <= 7300) return 'needs-improvement';
    return 'poor';
  }

  private getServerResponseRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 100) return 'good';
    if (value <= 300) return 'needs-improvement';
    return 'poor';
  }

  private getDOMCompleteRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 2000) return 'good';
    if (value <= 4000) return 'needs-improvement';
    return 'poor';
  }

  private getLCPRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 2500) return 'good';
    if (value <= 4000) return 'needs-improvement';
    return 'poor';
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
        this.updateMetric('Network Type', 
          {
            name: 'Network Type',
            value: this.getNetworkScore(connection.effectiveType),
            rating: this.getNetworkRating(connection.effectiveType),
            timestamp: Date.now()
          }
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
        this.updateMetric('Frame Rate', {
          name: 'Frame Rate',
          value: fps,
          rating: this.getFPSRating(fps),
          timestamp: Date.now()
        });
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
        this.updateMetric(entry.name, {
          name: entry.name,
          value: entry.startTime,
          rating: this.getPaintRating(entry),
          timestamp: Date.now()
        });
      }
    });

    paintObserver.observe({ entryTypes: ['paint'] });
  }

  private observeLongTasks(): void {
    const longTaskObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.updateMetric(
          'Long Task',
          {
            name: 'Long Task',
            value: entry.duration,
            rating: this.getLongTaskRating(entry.duration),
            timestamp: Date.now()
          }
        );
      }
    });

    longTaskObserver.observe({ entryTypes: ['longtask'] });
  }

  private getPaintRating(entry: PerformanceEntry): PerformanceMetric['rating'] {
    if (entry.name === 'first-contentful-paint') {
      return entry.startTime < 1000 ? 'good'
        : entry.startTime < 2500 ? 'needs-improvement'
        : 'poor';
    }
    return 'good';
  }

  private getLongTaskRating(duration: number): PerformanceMetric['rating'] {
    return duration < 50 ? 'good'
      : duration < 100 ? 'needs-improvement'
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
