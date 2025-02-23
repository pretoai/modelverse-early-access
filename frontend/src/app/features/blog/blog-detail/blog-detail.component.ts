import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BlogService, BlogPost } from '../../../services/blog.service';
import { SeoService } from '../../../services/seo.service';
import { SocialShareService } from '../../../services/social-share.service';
import { MarkdownModule } from 'ngx-markdown';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MarkdownModule],
  template: `
    <article *ngIf="post" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- Header -->
      <header class="mb-12">
        <div class="flex items-center gap-2 mb-6">
          <span
            *ngFor="let category of getCategories()"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
          >
            {{ category.attributes.name }}
          </span>
        </div>

        <h1
          class="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl mb-4"
        >
          {{ post.attributes.title }}
        </h1>

        <div class="flex items-center gap-4 text-gray-600 mb-6">
          <span class="flex items-center">
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {{ post.attributes.readingTime }} min read
          </span>
          <time [dateTime]="post.attributes.publishedAt">
            {{ post.attributes.publishedAt | date : 'mediumDate' }}
          </time>
        </div>

        <!-- Author info -->
        <div class="flex items-center">
          <img
            [src]="getAuthorAvatarUrl()"
            [alt]="getAuthorName()"
            class="h-12 w-12 rounded-full mr-4"
          />
          <div>
            <div class="text-lg font-medium text-gray-900">
              {{ getAuthorName() }}
            </div>
            <div class="text-gray-600">Author</div>
          </div>
        </div>
      </header>

      <!-- Featured Image -->
      <div class="relative aspect-[16/9] mb-12">
        <img
          [src]="getCoverImageUrl()"
          [alt]="
            post.attributes.coverImage?.data?.attributes?.alternativeText ||
            post.attributes.title
          "
          class="rounded-lg object-cover w-full h-full"
        />
      </div>

      <!-- Social Share Buttons -->
      <div class="flex items-center gap-4 mb-12">
        <span class="text-gray-700 font-medium">Share this article:</span>
        <button
          (click)="share('twitter')"
          class="text-gray-600 hover:text-blue-400 transition-colors"
          aria-label="Share on Twitter"
        >
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
            />
          </svg>
        </button>
        <button
          (click)="share('facebook')"
          class="text-gray-600 hover:text-blue-600 transition-colors"
          aria-label="Share on Facebook"
        >
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
        </button>
        <button
          (click)="share('linkedin')"
          class="text-gray-600 hover:text-blue-700 transition-colors"
          aria-label="Share on LinkedIn"
        >
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            />
          </svg>
        </button>
      </div>

      <!-- Content -->
      <div class="prose prose-lg max-w-none">
        <markdown [data]="post.attributes.content"></markdown>
      </div>

      <!-- Tags -->
      <div class="mt-12 pt-6 border-t border-gray-200">
        <h2 class="text-sm font-medium text-gray-500">Tags</h2>
        <div class="mt-2 flex flex-wrap gap-2">
          <span
            *ngFor="let tag of getTags()"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
          >
            {{ tag.attributes.name }}
          </span>
        </div>
      </div>
    </article>

    <!-- Loading State -->
    <div *ngIf="isLoading" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div class="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div class="h-4 bg-gray-200 rounded w-1/2 mb-12"></div>
        <div class="aspect-[16/9] bg-gray-200 rounded-lg mb-12"></div>
        <div class="space-y-4">
          <div class="h-4 bg-gray-200 rounded w-full"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6"></div>
          <div class="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div
      *ngIf="error"
      class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center"
    >
      <h2 class="text-2xl font-bold text-gray-900 mb-4">
        Oops! Something went wrong
      </h2>
      <p class="text-gray-600 mb-8">
        We couldn't load the blog post. Please try again later.
      </p>
      <a routerLink="/blog" class="text-blue-600 hover:text-blue-500">
        Return to Blog
      </a>
    </div>
  `,
})
export class BlogDetailComponent implements OnInit, OnDestroy {
  post: BlogPost | null = null;
  isLoading = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private seoService: SeoService,
    private socialShare: SocialShareService
  ) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.blogService.getBlogBySlug(slug).subscribe({
        next: (response) => {
          this.post = response.data;
          this.isLoading = false;
          if (this.post) {
            this.seoService.setMetaTags(this.post);
          }
        },
        error: (err) => {
          console.error('Error loading blog post:', err);
          this.isLoading = false;
          this.error = true;
        },
      });
    }
  }

  ngOnDestroy() {
    this.seoService.clearMetaTags();
  }

  getCoverImageUrl(): string {
    return (
      this.post?.attributes.coverImage?.data?.attributes?.url ||
      '/assets/images/default-blog-cover.jpg'
    );
  }

  getAuthorAvatarUrl(): string {
    return (
      this.post?.attributes.author?.data?.attributes?.avatar?.data?.attributes
        ?.url || '/assets/images/default-avatar.jpg'
    );
  }

  getAuthorName(): string {
    return this.post?.attributes.author?.data?.attributes?.name || 'Anonymous';
  }

  getCategories() {
    return this.post?.attributes.categories?.data || [];
  }

  getTags() {
    return this.post?.attributes.tags?.data || [];
  }

  share(platform: 'twitter' | 'facebook' | 'linkedin') {
    if (this.post) {
      this.socialShare.share(platform, this.post);
    }
  }
}
