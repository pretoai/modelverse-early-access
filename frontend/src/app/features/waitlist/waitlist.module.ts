import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WAITLIST_ROUTES } from './waitlist.routes';

@NgModule({
  imports: [
    RouterModule.forChild(WAITLIST_ROUTES)
  ]
})
export class WaitlistModule { }
