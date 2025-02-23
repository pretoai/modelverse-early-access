import { Route } from '@angular/router';
import { WaitlistModalComponent } from './components/waitlist-modal/waitlist-modal.component';
import { VerificationStatusComponent } from './components/verification-status/verification-status.component';

export const WAITLIST_ROUTES: Route[] = [
  {
    path: '',
    component: WaitlistModalComponent
  },
  {
    path: 'verify',
    component: VerificationStatusComponent
  }
];
