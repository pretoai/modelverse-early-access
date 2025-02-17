import { Component } from '@angular/core';
import { NzModalService } from 'ng-zorro-antd/modal';
import { WaitlistModalComponent } from '../waitlist/components/waitlist-modal/waitlist-modal.component';
import { FeaturesComponent } from './components/features/features.component';
import { HeroComponent } from './components/hero/hero.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';

@Component({
  selector: 'app-landing',
  template: `
    <div class="min-h-screen">
      <app-hero (joinWaitlist)="openWaitlistModal()"></app-hero>
      <app-features></app-features>
      <app-how-it-works></app-how-it-works>
      <app-testimonials></app-testimonials>
    </div>
  `,
  imports: [
    HeroComponent,
    FeaturesComponent,
    HowItWorksComponent,
    TestimonialsComponent
  ],
  standalone: true
})
export class LandingComponent {
  constructor(private modalService: NzModalService) {}

  openWaitlistModal(): void {
    this.modalService.create({
      nzContent: WaitlistModalComponent,
      nzFooter: null,
      nzWidth: 480,
      nzClassName: 'waitlist-modal'
    });
  }
}
