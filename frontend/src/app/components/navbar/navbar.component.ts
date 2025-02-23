import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd/modal';
import { WaitlistModalComponent } from '../../features/waitlist/components/waitlist-modal/waitlist-modal.component';
import { NzModalModule } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, NzModalModule],
  template: `
    <nav [class]="'fixed top-0 w-full z-50 transition-all duration-200 ' + (isScrolled ? 'bg-white shadow-md' : 'bg-transparent')">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex-shrink-0 flex items-center">
            <a href="/" class="w-auto h-8">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 60" class="h-full">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#3B82F6"/>
                    <stop offset="100%" style="stop-color:#2563EB"/>
                  </linearGradient>
                  <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style="stop-color:#1E293B"/>
                    <stop offset="100%" style="stop-color:#334155"/>
                  </linearGradient>
                </defs>
                
                <!-- Neural Network Logo Mark -->
                <g transform="translate(16, 6) scale(2)">
                  <!-- Main circular path -->
                  <path d="M12 0A12 12 0 0 1 12 24A12 12 0 0 1 12 0" 
                        fill="none" 
                        stroke="url(#logoGradient)" 
                        stroke-width="2.5"/>
                  
                  <!-- Neural network points -->
                  <circle cx="12" cy="6" r="1.5" fill="url(#logoGradient)"/>
                  <circle cx="16" cy="10" r="1.5" fill="url(#logoGradient)"/>
                  <circle cx="16" cy="14" r="1.5" fill="url(#logoGradient)"/>
                  <circle cx="12" cy="18" r="1.5" fill="url(#logoGradient)"/>
                  <circle cx="8" cy="14" r="1.5" fill="url(#logoGradient)"/>
                  <circle cx="8" cy="10" r="1.5" fill="url(#logoGradient)"/>
                  
                  <!-- Connecting lines with animation -->
                  <path d="M12 6L16 10M16 10L16 14M16 14L12 18M12 18L8 14M8 14L8 10M8 10L12 6" 
                        fill="none" 
                        stroke="url(#logoGradient)" 
                        stroke-width="1.2"
                        stroke-linecap="round">
                    <animate 
                      attributeName="stroke-dasharray"
                      values="0,100;100,0"
                      dur="3s"
                      repeatCount="indefinite"/>
                  </path>
                </g>
                
                <!-- Wordmark -->
                <g transform="translate(80, 0)">
                  <text x="0" y="38" 
                        font-family="Inter, Arial, sans-serif" 
                        font-weight="600" 
                        font-size="44" 
                        letter-spacing="-0.02em">
                    <tspan fill="url(#textGradient)">preto</tspan><tspan fill="url(#logoGradient)">.ai</tspan>
                  </text>
                </g>
              </svg>
            </a>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden sm:flex sm:space-x-8 items-center">
            <a (click)="scrollToSection('features')" 
               class="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium cursor-pointer">
              Features
            </a>
            <a (click)="scrollToSection('benefits')" 
               class="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium cursor-pointer">
              Benefits
            </a>
            <a (click)="scrollToSection('pricing')" 
               class="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium cursor-pointer">
              Pricing
            </a>
            <button 
              (click)="openWaitlistModal()"
              class="ml-8 inline-flex items-center justify-center rounded-md bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              Join Waitlist
            </button>
          </div>

          <!-- Mobile menu button -->
          <div class="flex items-center sm:hidden">
            <button 
              type="button" 
              (click)="toggleMobileMenu()"
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-controls="mobile-menu" 
              [attr.aria-expanded]="isMobileMenuOpen">
              <span class="sr-only">Open main menu</span>
              <svg 
                [class]="isMobileMenuOpen ? 'hidden' : 'block'"
                class="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg 
                [class]="isMobileMenuOpen ? 'block' : 'hidden'"
                class="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile menu -->
      <div 
        class="sm:hidden" 
        [class]="isMobileMenuOpen ? 'block' : 'hidden'"
        id="mobile-menu">
        <div class="pt-2 pb-3 space-y-1 bg-white shadow-lg">
          <a (click)="scrollToSection('features')" 
             class="text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 text-base font-medium cursor-pointer">
            Features
          </a>
          <a (click)="scrollToSection('benefits')" 
             class="text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 text-base font-medium cursor-pointer">
            Benefits
          </a>
          <a (click)="scrollToSection('pricing')" 
             class="text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 text-base font-medium cursor-pointer">
            Pricing
          </a>
          <button 
            (click)="openWaitlistModal()"
            class="w-full text-left text-blue-600 hover:text-blue-700 hover:bg-gray-50 block px-3 py-2 text-base font-medium">
            Join Waitlist
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    :host {
      display: block;
      height: 4rem;
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  constructor(private modalService: NzModalService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.isMobileMenuOpen = false;
    }
  }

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
    this.isMobileMenuOpen = false;
  }
}
