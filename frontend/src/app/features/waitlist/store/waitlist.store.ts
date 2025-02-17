import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { Observable, switchMap, tap, catchError, EMPTY } from 'rxjs';
import { WaitlistService, WaitlistEntry, StatusResponse } from '../services/waitlist.service';
import { NzMessageService } from 'ng-zorro-antd/message';

interface WaitlistState {
  isLoading: boolean;
  email: string | null;
  status: StatusResponse | null;
  error: string | null;
}

const initialState: WaitlistState = {
  isLoading: false,
  email: null,
  status: null,
  error: null
};

@Injectable()
export class WaitlistStore extends ComponentStore<WaitlistState> {
  constructor(
    private waitlistService: WaitlistService,
    private message: NzMessageService
  ) {
    super(initialState);
  }

  // Selectors
  readonly isLoading$ = this.select(state => state.isLoading);
  readonly email$ = this.select(state => state.email);
  readonly status$ = this.select(state => state.status);
  readonly error$ = this.select(state => state.error);

  // Updaters
  readonly setLoading = this.updater((state, isLoading: boolean) => ({
    ...state,
    isLoading
  }));

  readonly setError = this.updater((state, error: string | null) => ({
    ...state,
    error
  }));

  readonly setStatus = this.updater((state, status: StatusResponse) => ({
    ...state,
    status
  }));

  // Effects
  readonly submitWaitlist = this.effect((entry$: Observable<WaitlistEntry>) =>
    entry$.pipe(
      tap(() => this.setLoading(true)),
      switchMap(entry =>
        this.waitlistService.submitWaitlist(entry).pipe(
          tap({
            next: response => {
              this.message.success(response.message);
              this.patchState({ email: entry.email });
            },
            error: error => {
              this.setError(error.error?.message || 'Failed to submit. Please try again.');
              this.message.error('Failed to submit. Please try again.');
            }
          }),
          catchError(() => EMPTY)
        )
      ),
      tap(() => this.setLoading(false))
    )
  );

  readonly verifyToken = this.effect((token$: Observable<string>) =>
    token$.pipe(
      tap(() => this.setLoading(true)),
      switchMap(token =>
        this.waitlistService.verifyToken(token).pipe(
          tap({
            next: response => {
              if (response.status === 'verified') {
                this.message.success('Email verified successfully!');
              }
            },
            error: error => {
              this.setError(error.error?.message || 'Verification failed. Please try again.');
              this.message.error('Verification failed. Please try again.');
            }
          }),
          catchError(() => EMPTY)
        )
      ),
      tap(() => this.setLoading(false))
    )
  );

  readonly checkStatus = this.effect((email$: Observable<string>) =>
    email$.pipe(
      tap(() => this.setLoading(true)),
      switchMap(email =>
        this.waitlistService.checkStatus(email).pipe(
          tap({
            next: status => this.setStatus(status),
            error: error => {
              this.setError(error.error?.message || 'Failed to check status.');
              this.message.error('Failed to check status.');
            }
          }),
          catchError(() => EMPTY)
        )
      ),
      tap(() => this.setLoading(false))
    )
  );
}
