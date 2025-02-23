import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { WaitlistModalComponent } from '../waitlist/components/waitlist-modal/waitlist-modal.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturesComponent } from './components/features/features.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { BlogSectionComponent } from './components/blog-section/blog-section.component';

@Component({
  selector: 'app-landing',
  template: `
    <div class="min-h-screen">
      <app-hero (joinWaitlist)="openWaitlistModal()"></app-hero>
      <app-features id="features"></app-features>
      <app-how-it-works id="benefits"></app-how-it-works>
      <app-blog-section></app-blog-section>
    </div>
  `,
  imports: [
    CommonModule,
    NzModalModule,
    HeroComponent,
    FeaturesComponent,
    HowItWorksComponent,
    BlogSectionComponent
  ],
  standalone: true
})
export class LandingComponent {
  constructor(private modalService: NzModalService) {}

  openWaitlistModal(): void {
    const modalConfig = {
      nzContent: WaitlistModalComponent,
      nzFooter: null,
      nzWidth: 520,
      nzCentered: true,
      nzClassName: 'waitlist-modal',
      nzClosable: true,
      nzMaskClosable: true,
      nzWrapClassName: 'vertical-center-modal',
      nzStyle: { top: '20px' },
      nzBodyStyle: { padding: '0' },
      nzMask: true,
      nzMaskStyle: { backgroundColor: 'rgba(0, 0, 0, 0.45)' }
    };

    this.modalService.create(modalConfig);
  }
}
