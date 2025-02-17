import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appProgressiveImg]',
  standalone: true
})
export class ProgressiveImgDirective implements OnInit {
  @Input() src!: string;
  @Input() placeholder?: string;
  @Input() threshold = '50px';

  private observer!: IntersectionObserver;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    // Set initial blur placeholder
    if (this.placeholder) {
      this.renderer.setAttribute(this.el.nativeElement, 'src', this.placeholder);
      this.renderer.addClass(this.el.nativeElement, 'blur-sm');
    }

    // Set up intersection observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.loadImage();
            this.observer.unobserve(this.el.nativeElement);
          }
        });
      },
      {
        rootMargin: this.threshold
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private loadImage() {
    const img = new Image();
    img.src = this.src;
    img.onload = () => {
      this.renderer.setAttribute(this.el.nativeElement, 'src', this.src);
      this.renderer.removeClass(this.el.nativeElement, 'blur-sm');
      this.renderer.addClass(this.el.nativeElement, 'blur-0');
      this.renderer.addClass(this.el.nativeElement, 'transition-all');
      this.renderer.addClass(this.el.nativeElement, 'duration-700');
    };
  }
}
