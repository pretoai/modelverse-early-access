import { Component, OnInit } from '@angular/core';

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
  `]
})
export class TestimonialsComponent implements OnInit {
  testimonials: Testimonial[] = [
    {
      content: "Cascade has transformed how we deploy ML models. What used to take days now takes minutes, and the monitoring capabilities are exceptional.",
      author: {
        name: "Sarah Chen",
        role: "ML Engineering Lead",
        company: "TechCorp",
        image: "assets/images/testimonials/sarah.jpg"
      }
    },
    {
      content: "The automatic scaling and monitoring features have saved us countless hours of DevOps work. It's exactly what we needed.",
      author: {
        name: "Michael Rodriguez",
        role: "Data Science Director",
        company: "AI Solutions",
        image: "assets/images/testimonials/michael.jpg"
      }
    },
    {
      content: "We've reduced our model deployment time by 80% since switching to Cascade. The platform is intuitive and powerful.",
      author: {
        name: "Emily Watson",
        role: "Head of AI",
        company: "DataFirst",
        image: "assets/images/testimonials/emily.jpg"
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
