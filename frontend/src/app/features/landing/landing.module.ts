import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageModule } from 'ng-zorro-antd/message';

import { LandingComponent } from './landing.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturesComponent } from './components/features/features.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    NzButtonModule,
    NzModalModule,
    NzMessageModule,
    RouterModule.forChild([
      {
        path: '',
        component: LandingComponent
      }
    ])
  ]
})
export class LandingModule { }
