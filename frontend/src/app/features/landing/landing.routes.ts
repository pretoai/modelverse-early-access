import { Route } from '@angular/router';
import { LandingComponent } from './landing.component';

export const LANDING_ROUTES: Route[] = [
  {
    path: '',
    component: LandingComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: LandingComponent
      },
      {
        path: 'features',
        component: LandingComponent
      },
      {
        path: 'benefits',
        component: LandingComponent
      },
      {
        path: 'pricing',
        component: LandingComponent
      }
    ]
  }
];
