import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/landing/landing.module').then(m => m.LandingModule)
  },
  {
    path: 'waitlist',
    loadChildren: () => import('./features/waitlist/waitlist.module').then(m => m.WaitlistModule)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
