import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';

import { LANDING_ROUTES } from './landing.routes';
import { LandingComponent } from './landing.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturesComponent } from './components/features/features.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { WaitlistModalComponent } from '../waitlist/components/waitlist-modal/waitlist-modal.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(LANDING_ROUTES),
    NzModalModule,
    NzButtonModule,
    NzMessageModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    WaitlistModalComponent,
    LandingComponent,
    HeroComponent,
    FeaturesComponent,
    TestimonialsComponent,
    HowItWorksComponent
  ]
})
export class LandingModule { }
