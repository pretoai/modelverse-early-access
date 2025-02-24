import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface WaitlistEntry {
  email: string;
  businessRole: string;
}

export interface WaitlistResponse {
  success: boolean;
  message: string;
  expiryTime: string;
}

export interface VerificationResponse {
  status: 'pending' | 'verified' | 'blocked';
  remainingAttempts?: number;
  cooldownTime?: number;
}

export interface StatusResponse {
  status: 'pending' | 'verified' | 'blocked';
  attempts: number;
  lastAttempt: string;
  isInCooldown: boolean;
  cooldownRemaining?: number;
}

@Injectable({
  providedIn: 'root'
})
export class WaitlistService {
  private apiUrl = `${environment.strapiUrl}/waitlist`;

  constructor(private http: HttpClient) {}

  submitWaitlist(entry: WaitlistEntry): Observable<WaitlistResponse> {
    return this.http.post<WaitlistResponse>(this.apiUrl, entry);
  }

  verifyToken(token: string): Observable<VerificationResponse> {
    return this.http.post<VerificationResponse>(`${this.apiUrl}/verify`, { token });
  }

  checkStatus(email: string): Observable<StatusResponse> {
    return this.http.get<StatusResponse>(`${this.apiUrl}/status/${email}`);
  }
}
