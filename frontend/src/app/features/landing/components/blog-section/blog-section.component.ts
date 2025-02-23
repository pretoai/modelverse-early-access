import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { BlogService, BlogPost } from '../../../../services/blog.service';

@Component({
  selector: 'app-blog-section',
  standalone: true,
  imports: [CommonModule, RouterModule, NzSkeletonModule],
  template: `
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-4xl font-bold tracking-tight text-gray-900">
            Latest from Our Blog
          </h2>
          <p class="mt-4 text-xl text-gray-600">
            Stay up to date with the latest in AI and machine learning.
          </p>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ng-container *ngIf="!isLoading && !hasError; else fallbackContent">
            <article
              *ngFor="let post of blogPosts"
              class="flex flex-col overflow-hidden rounded-lg shadow-lg"
              [class.border-2]="post.attributes.featured"
              [class.border-blue-500]="post.attributes.featured"
            >
              <div class="flex-shrink-0 relative">
                <img
                  [src]="getCoverImageUrl(post)"
                  [alt]="
                    post.attributes.coverImage?.data?.attributes
                      ?.alternativeText || post.attributes.title
                  "
                  class="h-48 w-full object-cover"
                />
                <div
                  *ngIf="post.attributes.featured"
                  class="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded text-sm"
                >
                  Featured
                </div>
              </div>
              <div class="flex flex-1 flex-col justify-between bg-white p-6">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-3">
                    <span
                      *ngFor="let category of getCategories(post)"
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {{ category.attributes.name }}
                    </span>
                  </div>
                  <a
                    [routerLink]="['/blog', post.attributes.slug]"
                    class="mt-2 block"
                  >
                    <p class="text-xl font-semibold text-gray-900">
                      {{ post.attributes.title }}
                    </p>
                    <p class="mt-3 text-base text-gray-500">
                      {{ post.attributes.description }}
                    </p>
                  </a>
                  <div
                    class="mt-3 flex items-center gap-4 text-sm text-gray-500"
                  >
                    <span class="flex items-center">
                      <svg
                        class="w-4 h-4 mr-1"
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
                    <span
                      *ngIf="getTags(post).length > 0"
                      class="flex items-center"
                    >
                      <svg
                        class="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"
                        />
                      </svg>
                      {{ getTagNames(post) }}
                    </span>
                  </div>
                </div>
                <div class="mt-6 flex items-center">
                  <div class="flex-shrink-0">
                    <img
                      [src]="getAuthorAvatarUrl(post)"
                      [alt]="getAuthorName(post)"
                      class="h-10 w-10 rounded-full"
                    />
                  </div>
                  <div class="ml-3">
                    <p class="text-sm font-medium text-gray-900">
                      {{ getAuthorName(post) }}
                    </p>
                    <div class="flex space-x-1 text-sm text-gray-500">
                      <time [dateTime]="post.attributes.publishedAt">
                        {{ post.attributes.publishedAt | date : 'mediumDate' }}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </ng-container>
        </div>

        <div class="mt-12 text-center">
          <a
            routerLink="/blog"
            class="inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            View All Posts
            <svg
              class="ml-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <ng-template #fallbackContent>
      <article
        *ngFor="let i of [1, 2, 3]"
        class="flex flex-col overflow-hidden rounded-lg shadow-lg"
      >
        <div class="flex-shrink-0">
          <div class="h-48 w-full bg-gray-200 animate-pulse"></div>
        </div>
        <div class="flex flex-1 flex-col justify-between bg-white p-6">
          <div class="flex-1">
            <div class="flex gap-2 mb-3">
              <div class="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
              <div class="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
            </div>
            <div class="h-6 bg-gray-200 rounded w-3/4 mb-3 animate-pulse"></div>
            <div class="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div class="h-4 bg-gray-200 rounded w-2/3 mt-2 animate-pulse"></div>
            <div class="mt-3 flex gap-3">
              <div class="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
              <div class="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
            </div>
          </div>
          <div class="mt-6 flex items-center">
            <div class="flex-shrink-0">
              <div
                class="h-10 w-10 rounded-full bg-gray-200 animate-pulse"
              ></div>
            </div>
            <div class="ml-3">
              <div
                class="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse"
              ></div>
              <div class="h-3 bg-gray-200 rounded w-16 animate-pulse"></div>
            </div>
          </div>
        </div>
      </article>
    </ng-template>
  `,
})
export class BlogSectionComponent implements OnInit {
  blogPosts: BlogPost[] = [];
  isLoading = true;
  hasError = false;

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getBlogs(1, 3).subscribe({
      next: (response) => {
        this.blogPosts = response.data;
        this.isLoading = false;
        this.hasError = false;
      },
      error: (error) => {
        console.error('Error fetching blog posts:', error);
        this.isLoading = false;
        this.hasError = true;
      },
    });
  }

  getCoverImageUrl(post: BlogPost): string {
    return (
      post.attributes.coverImage?.data?.attributes?.url ||
      '/assets/images/default-blog-cover.jpg'
    );
  }

  getAuthorAvatarUrl(post: BlogPost): string {
    return (
      post.attributes.author?.data?.attributes?.avatar?.data?.attributes?.url ||
      '/assets/images/default-avatar.jpg'
    );
  }

  getAuthorName(post: BlogPost): string {
    return post.attributes.author?.data?.attributes?.name || 'Anonymous';
  }

  getCategories(post: BlogPost) {
    return post.attributes.categories?.data || [];
  }

  getTags(post: BlogPost) {
    return post.attributes.tags?.data || [];
  }

  getTagNames(post: BlogPost): string {
    return this.getTags(post)
      .map((tag) => tag.attributes.name)
      .join(', ');
  }
}
