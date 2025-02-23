import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';

interface Testimonial {
  content: string;
  author: {
    name: string;
    role: string;
    company: string;
    image: string;
  };
}

@Component({
  selector: 'app-testimonials',
  template: `
    <div class="bg-white py-24 sm:py-32">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="mx-auto max-w-xl text-center">
          <h2 class="text-lg font-semibold leading-8 tracking-tight text-primary-600">Testimonials</h2>
          <p class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by ML Teams Everywhere
          </p>
        </div>
        
        <div class="mx-auto mt-16 flow-root max-w-2xl lg:mx-0 lg:max-w-none">
          <div class="-mt-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
            <div *ngFor="let testimonial of testimonials" 
                 class="pt-8 sm:inline-block sm:w-full sm:px-4">
              <figure class="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
                <blockquote class="text-gray-900">
                  <p>"{{ testimonial.content }}"</p>
                </blockquote>
                <figcaption class="mt-6 flex items-center gap-x-4">
                  <img 
                    [src]="testimonial.author.image" 
                    [alt]="testimonial.author.name"
                    class="h-10 w-10 rounded-full bg-gray-50">
                  <div>
                    <div class="font-semibold text-gray-900">{{ testimonial.author.name }}</div>
                    <div class="text-gray-600">
                      {{ testimonial.author.role }} at {{ testimonial.author.company }}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div class="mt-16 flex justify-center gap-8 sm:gap-12">
          <nz-carousel [nzAutoPlay]="true" [nzEffect]="'fade'" class="w-full">
            <div nz-carousel-content *ngFor="let logo of companyLogos">
              <img [src]="logo" alt="Company logo" class="h-8 object-contain">
            </div>
          </nz-carousel>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep .ant-carousel .slick-slide {
      text-align: center;
      overflow: hidden;
    }
  `],
  imports: [
    CommonModule,
    NzCarouselModule
  ]
})
export class TestimonialsComponent implements OnInit {
  testimonials: Testimonial[] = [
    {
      content: "ModelVerse has transformed how we deploy and manage our ML models. The platform is intuitive and powerful.",
      author: {
        name: "Sarah Johnson",
        role: "ML Engineer",
        company: "TechCorp",
        image: "assets/images/placeholder.svg"
      }
    },
    {
      content: "The real-time monitoring capabilities have given us unprecedented visibility into our model performance.",
      author: {
        name: "Michael Chen",
        role: "Data Science Lead",
        company: "DataTech",
        image: "assets/images/placeholder.svg"
      }
    },
    {
      content: "Deployment time reduced from days to minutes. ModelVerse is a game-changer for ML teams.",
      author: {
        name: "Emily Rodriguez",
        role: "AI Product Manager",
        company: "AIScale",
        image: "assets/images/placeholder.svg"
      }
    }
  ];

  companyLogos: string[] = [
    'assets/images/logos/company1.svg',
    'assets/images/logos/company2.svg',
    'assets/images/logos/company3.svg',
    'assets/images/logos/company4.svg'
  ];

  ngOnInit(): void {
    // Preload images
    this.testimonials.forEach(testimonial => {
      const img = new Image();
      img.src = testimonial.author.image;
    });

    this.companyLogos.forEach(logo => {
      const img = new Image();
      img.src = logo;
    });
  }
}
