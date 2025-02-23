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
          <h2 class="text-4xl font-bold tracking-tight text-gray-900">Latest from Our Blog</h2>
          <p class="mt-4 text-xl text-gray-600">Stay up to date with the latest in AI and machine learning.</p>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ng-container *ngIf="!isLoading; else loadingTpl">
            <article *ngFor="let post of blogPosts" class="flex flex-col overflow-hidden rounded-lg shadow-lg">
              <div class="flex-shrink-0">
                <img 
                  [src]="getCoverImageUrl(post)"
                  [alt]="post.attributes.title"
                  class="h-48 w-full object-cover"
                >
              </div>
              <div class="flex flex-1 flex-col justify-between bg-white p-6">
                <div class="flex-1">
                  <p class="text-sm font-medium text-blue-600">
                    <a href="/blog" class="hover:underline">Article</a>
                  </p>
                  <a [routerLink]="['/blog', post.attributes.slug]" class="mt-2 block">
                    <p class="text-xl font-semibold text-gray-900">{{ post.attributes.title }}</p>
                    <p class="mt-3 text-base text-gray-500">{{ post.attributes.description }}</p>
                  </a>
                </div>
                <div class="mt-6 flex items-center">
                  <div class="flex-shrink-0">
                    <img 
                      [src]="getAuthorAvatarUrl(post)"
                      [alt]="getAuthorName(post)"
                      class="h-10 w-10 rounded-full"
                    >
                  </div>
                  <div class="ml-3">
                    <p class="text-sm font-medium text-gray-900">
                      {{ getAuthorName(post) }}
                    </p>
                    <div class="flex space-x-1 text-sm text-gray-500">
                      <time [dateTime]="post.attributes.publishedAt">
                        {{ post.attributes.publishedAt | date:'mediumDate' }}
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
            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <ng-template #loadingTpl>
      <div *ngFor="let i of [1,2,3]" class="flex flex-col overflow-hidden rounded-lg shadow-lg">
        <nz-skeleton [nzActive]="true" [nzParagraph]="{ rows: 4 }"></nz-skeleton>
      </div>
    </ng-template>
  `
})
export class BlogSectionComponent implements OnInit {
  blogPosts: BlogPost[] = [];
  isLoading = true;

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getBlogs(1, 3).subscribe({
      next: (response) => {
        this.blogPosts = response.data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching blog posts:', error);
        this.isLoading = false;
      }
    });
  }

  getCoverImageUrl(post: BlogPost): string {
    return post.attributes.coverImage?.data?.attributes?.url || '/assets/images/default-blog-cover.jpg';
  }

  getAuthorAvatarUrl(post: BlogPost): string {
    return post.attributes.author?.data?.attributes?.avatar?.data?.attributes?.url || '/assets/images/default-avatar.jpg';
  }

  getAuthorName(post: BlogPost): string {
    return post.attributes.author?.data?.attributes?.name || 'Anonymous';
  }
}
