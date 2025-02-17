import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timer, BehaviorSubject } from 'rxjs';
import { retryWhen, delayWhen, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  version: string;
  services: {
    database: string;
    email: string;
  };
  metrics: {
    uptime: number;
    memoryUsage: {
      heapUsed: number;
      heapTotal: number;
      rss: number;
    };
    timestamp: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class HealthService {
  private healthStatus = new BehaviorSubject<HealthStatus | null>(null);
  private checkInterval = 30000; // 30 seconds
  private maxRetries = 3;

  healthStatus$ = this.healthStatus.asObservable();

  constructor(private http: HttpClient) {
    this.startHealthCheck();
  }

  private startHealthCheck(): void {
    timer(0, this.checkInterval).subscribe(() => {
      this.checkHealth().subscribe({
        next: (status) => {
          this.healthStatus.next(status);
          this.logHealthMetrics(status);
        },
        error: (error) => {
          console.error('Health check failed:', error);
          this.healthStatus.next({
            status: 'unhealthy',
            version: 'unknown',
            services: {
              database: 'unknown',
              email: 'unknown'
            },
            metrics: {
              uptime: 0,
              memoryUsage: {
                heapUsed: 0,
                heapTotal: 0,
                rss: 0
              },
              timestamp: new Date().toISOString()
            }
          });
        }
      });
    });
  }

  checkHealth(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(`${environment.apiUrl}/health`).pipe(
      retryWhen(errors => 
        errors.pipe(
          delayWhen((_, index) => timer(Math.min(1000 * Math.pow(2, index), 10000))),
          tap(error => {
            if (error.status === 503) {
              this.triggerRollback();
            }
          })
        )
      )
    );
  }

  private triggerRollback(): void {
    // Notify monitoring system
    console.error('Service unhealthy, initiating rollback');
    
    // You can implement additional rollback triggers here
    // For example, calling a monitoring service or CI/CD pipeline
    
    if (environment.production) {
      // In production, we might want to notify operations team
      this.notifyOperations('Service unhealthy, automatic rollback initiated');
    }
  }

  private notifyOperations(message: string): void {
    // Implement your notification logic here
    // This could be a call to PagerDuty, Slack, or other notification services
    console.error('Operations notification:', message);
  }

  private logHealthMetrics(status: HealthStatus): void {
    if (environment.production) {
      // In production, send metrics to monitoring system
      // Example: Google Cloud Monitoring, DataDog, etc.
      const metrics = {
        timestamp: new Date().toISOString(),
        version: status.version,
        uptime: status.metrics.uptime,
        heapUsed: status.metrics.memoryUsage.heapUsed,
        heapTotal: status.metrics.memoryUsage.heapTotal,
        status: status.status === 'healthy' ? 1 : 0
      };

      // Log metrics (implement your logging logic here)
      console.log('Health metrics:', metrics);
    }
  }
}
