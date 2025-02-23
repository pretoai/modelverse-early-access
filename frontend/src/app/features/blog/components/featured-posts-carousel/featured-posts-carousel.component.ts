import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BlogService, BlogPost } from '../../../../services/blog.service';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-featured-posts-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="relative overflow-hidden bg-gray-100 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Featured Posts Carousel -->
        <div class="relative">
          <div class="flex transition-transform duration-500 ease-in-out"
               [style.transform]="'translateX(-' + (currentSlide * 100) + '%)'">
            <div *ngFor="let post of featuredPosts; let i = index" 
                 class="w-full flex-shrink-0">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <!-- Image -->
                <div class="relative aspect-[16/9] overflow-hidden rounded-xl">
                  <img 
                    [src]="getCoverImageUrl(post)"
                    [alt]="post.attributes.coverImage?.data?.attributes?.alternativeText || post.attributes.title"
                    class="absolute inset-0 w-full h-full object-cover"
                  >
                </div>
                
                <!-- Content -->
                <div class="flex flex-col justify-center">
                  <div class="flex items-center gap-2 mb-4">
                    <span *ngFor="let category of getCategories(post)" 
                      class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {{ category.attributes.name }}
                    </span>
                  </div>
                  
                  <h2 class="text-3xl font-bold text-gray-900 mb-4">
                    {{ post.attributes.title }}
                  </h2>
                  
                  <p class="text-lg text-gray-600 mb-6">
                    {{ post.attributes.description }}
                  </p>
                  
                  <div class="flex items-center gap-4 mb-6">
                    <div class="flex items-center">
                      <img 
                        [src]="getAuthorAvatarUrl(post)"
                        [alt]="getAuthorName(post)"
                        class="h-10 w-10 rounded-full mr-3"
                      >
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ getAuthorName(post) }}
                        </div>
                        <time class="text-sm text-gray-500" [dateTime]="post.attributes.publishedAt">
                          {{ post.attributes.publishedAt | date:'mediumDate' }}
                        </time>
                      </div>
                    </div>
                    
                    <span class="flex items-center text-sm text-gray-500">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {{ post.attributes.readingTime }} min read
                    </span>
                  </div>
                  
                  <a [routerLink]="['/blog', post.attributes.slug]"
                     class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Read Article
                    <svg class="ml-2 -mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <button 
            *ngIf="featuredPosts.length > 1"
            (click)="previousSlide()"
            class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg class="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            *ngIf="featuredPosts.length > 1"
            (click)="nextSlide()"
            class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg class="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <!-- Dots -->
          <div *ngIf="featuredPosts.length > 1" 
               class="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex space-x-2 mt-4">
            <button 
              *ngFor="let post of featuredPosts; let i = index"
              (click)="goToSlide(i)"
              [class.bg-blue-600]="currentSlide === i"
              [class.bg-gray-300]="currentSlide !== i"
              class="h-2 w-2 rounded-full focus:outline-none"
            ></button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FeaturedPostsCarouselComponent implements OnInit, OnDestroy {
  featuredPosts: BlogPost[] = [];
  currentSlide = 0;
  private autoplaySubscription?: Subscription;

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadFeaturedPosts();
    this.startAutoplay();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  loadFeaturedPosts() {
    this.blogService.getFeaturedBlogs().subscribe(response => {
      this.featuredPosts = response.data;
    });
  }

  previousSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.featuredPosts.length) % this.featuredPosts.length;
    this.resetAutoplay();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.featuredPosts.length;
    this.resetAutoplay();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.resetAutoplay();
  }

  private startAutoplay() {
    this.autoplaySubscription = interval(5000).subscribe(() => {
      if (this.featuredPosts.length > 1) {
        this.nextSlide();
      }
    });
  }

  private stopAutoplay() {
    if (this.autoplaySubscription) {
      this.autoplaySubscription.unsubscribe();
    }
  }

  private resetAutoplay() {
    this.stopAutoplay();
    this.startAutoplay();
  }

  getCoverImageUrl(post: BlogPost): string {
    return post.attributes.coverImage?.data?.attributes?.url || '/assets/images/default-blog-cover.jpg';
  }

  getAuthorAvatarUrl(post: BlogPost): string {
    return post.attributes.author?.data?.attributes?.avatar?.data?.attributes?.url || 
           '/assets/images/default-avatar.jpg';
  }

  getAuthorName(post: BlogPost): string {
    return post.attributes.author?.data?.attributes?.name || 'Anonymous';
  }

  getCategories(post: BlogPost) {
    return post.attributes.categories?.data || [];
  }
}
