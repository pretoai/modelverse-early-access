import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost, Category, Tag, BlogFilters } from '../../../services/blog.service';
import { FeaturedPostsCarouselComponent } from '../components/featured-posts-carousel/featured-posts-carousel.component';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

interface SortOption {
  label: string;
  value: string;
  order: 'asc' | 'desc';
}

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, FeaturedPostsCarouselComponent],
  template: `
    <!-- Featured Posts Carousel -->
    <app-featured-posts-carousel></app-featured-posts-carousel>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Blog</h1>
        <p class="mt-4 text-xl text-gray-600">Insights and updates from our team</p>
      </div>

      <!-- Filters and Sort -->
      <div class="mb-12 grid gap-6 md:grid-cols-[300px,1fr]">
        <!-- Sidebar Filters -->
        <aside class="space-y-8">
          <!-- Search -->
          <div>
            <label for="search" class="block text-sm font-medium text-gray-700">Search</label>
            <div class="mt-1 relative rounded-md shadow-sm">
              <input
                type="search"
                name="search"
                id="search"
                [(ngModel)]="filters.search"
                (ngModelChange)="onSearchChange($event)"
                class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                placeholder="Search articles..."
              >
            </div>
          </div>

          <!-- Sort -->
          <div>
            <label for="sort" class="block text-sm font-medium text-gray-700">Sort By</label>
            <select
              id="sort"
              [(ngModel)]="selectedSort"
              (ngModelChange)="onSortChange($event)"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option *ngFor="let option of sortOptions" [value]="option.value">
                {{ option.label }}
              </option>
            </select>
          </div>

          <!-- Categories -->
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">Categories</h3>
            <div class="space-y-2">
              <label *ngFor="let category of categories" class="flex items-center">
                <input
                  type="checkbox"
                  [checked]="isCategorySelected(category.id)"
                  (change)="toggleCategory(category.id)"
                  class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                >
                <span class="ml-2 text-sm text-gray-600">{{ category.attributes.name }}</span>
              </label>
            </div>
          </div>

          <!-- Tags -->
          <div>
            <h3 class="text-sm font-medium text-gray-700 mb-3">Tags</h3>
            <div class="space-y-2">
              <label *ngFor="let tag of tags" class="flex items-center">
                <input
                  type="checkbox"
                  [checked]="isTagSelected(tag.id)"
                  (change)="toggleTag(tag.id)"
                  class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                >
                <span class="ml-2 text-sm text-gray-600">{{ tag.attributes.name }}</span>
              </label>
            </div>
          </div>

          <!-- Featured Only -->
          <div>
            <label class="flex items-center">
              <input
                type="checkbox"
                [(ngModel)]="filters.featured"
                (change)="loadPosts()"
                class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              >
              <span class="ml-2 text-sm text-gray-600">Featured posts only</span>
            </label>
          </div>
        </aside>

        <!-- Blog Posts Grid -->
        <div>
          <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <article *ngFor="let post of posts" 
              class="flex flex-col overflow-hidden rounded-lg shadow-lg"
              [class.border-2]="post.attributes.featured"
              [class.border-blue-500]="post.attributes.featured">
              <div class="flex-shrink-0 relative">
                <img 
                  [src]="getCoverImageUrl(post)"
                  [alt]="post.attributes.coverImage?.data?.attributes?.alternativeText || post.attributes.title"
                  class="h-48 w-full object-cover"
                >
                <div *ngIf="post.attributes.featured" 
                  class="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded text-sm">
                  Featured
                </div>
              </div>
              <div class="flex flex-1 flex-col justify-between bg-white p-6">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-3">
                    <span *ngFor="let category of getPostCategories(post)" 
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {{ category.attributes.name }}
                    </span>
                  </div>
                  <a [routerLink]="['/blog', post.attributes.slug]" class="mt-2 block">
                    <p class="text-xl font-semibold text-gray-900">{{ post.attributes.title }}</p>
                    <p class="mt-3 text-base text-gray-500">{{ post.attributes.description }}</p>
                  </a>
                  <div class="mt-3 flex items-center gap-4 text-sm text-gray-500">
                    <span class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {{ post.attributes.readingTime }} min read
                    </span>
                    <span *ngIf="getPostTags(post).length > 0" class="flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      {{ getPostTagNames(post) }}
                    </span>
                  </div>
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
          </div>

          <!-- Loading More Indicator -->
          <div *ngIf="isLoadingMore" class="mt-8 text-center">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-2 text-gray-600">Loading more posts...</p>
          </div>

          <!-- No More Posts Indicator -->
          <div *ngIf="!hasMorePosts && posts.length > 0" class="mt-8 text-center text-gray-600">
            No more posts to load
          </div>

          <!-- No Posts Found -->
          <div *ngIf="!isLoading && posts.length === 0" class="mt-8 text-center">
            <p class="text-gray-600">No posts found matching your criteria</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Initial Loading State -->
    <div *ngIf="isLoading" class="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
      <div class="bg-white p-4 rounded-lg shadow-xl">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    </div>
  `
})
export class BlogListComponent implements OnInit, OnDestroy {
  posts: BlogPost[] = [];
  categories: Category[] = [];
  tags: Tag[] = [];
  isLoading = true;
  isLoadingMore = false;
  currentPage = 1;
  pageSize = 9;
  totalItems = 0;
  hasMorePosts = true;
  Math = Math;

  sortOptions: SortOption[] = [
    { label: 'Latest First', value: 'publishedAt:desc', order: 'desc' },
    { label: 'Oldest First', value: 'publishedAt:asc', order: 'asc' },
    { label: 'Most Popular', value: 'views:desc', order: 'desc' },
    { label: 'Title A-Z', value: 'title:asc', order: 'asc' },
    { label: 'Title Z-A', value: 'title:desc', order: 'desc' }
  ];

  selectedSort = this.sortOptions[0].value;

  filters: BlogFilters = {
    search: '',
    categories: [],
    tags: [],
    featured: false,
    sortBy: 'publishedAt',
    sortOrder: 'desc'
  };

  private searchSubject = new Subject<string>();
  private scrollThreshold = 200;

  constructor(private blogService: BlogService) {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.resetPosts();
      });
  }

  @HostListener('window:scroll', ['$event'])
  onScroll() {
    if (this.isLoadingMore || !this.hasMorePosts) return;

    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (documentHeight - (scrollTop + windowHeight) < this.scrollThreshold) {
      this.loadMorePosts();
    }
  }

  ngOnInit() {
    this.loadCategories();
    this.loadTags();
    this.loadPosts();
  }

  ngOnDestroy() {
    this.searchSubject.complete();
  }

  resetPosts() {
    this.currentPage = 1;
    this.posts = [];
    this.hasMorePosts = true;
    this.loadPosts();
  }

  loadMorePosts() {
    if (this.isLoadingMore || !this.hasMorePosts) return;
    
    this.currentPage++;
    this.loadPosts(true);
  }

  loadPosts(append = false) {
    if (!append) {
      this.isLoading = true;
    } else {
      this.isLoadingMore = true;
    }

    // Parse sort option
    const [sortBy, sortOrder] = this.selectedSort.split(':') as [string, 'asc' | 'desc'];
    this.filters.sortBy = sortBy as 'publishedAt' | 'views' | 'title';
    this.filters.sortOrder = sortOrder;

    this.blogService.getBlogs(this.currentPage, this.pageSize, this.filters).subscribe({
      next: (response) => {
        if (append) {
          this.posts = [...this.posts, ...response.data];
        } else {
          this.posts = response.data;
        }
        this.totalItems = response.meta.pagination.total;
        this.hasMorePosts = this.posts.length < this.totalItems;
        this.isLoading = false;
        this.isLoadingMore = false;
      },
      error: (error) => {
        console.error('Error loading posts:', error);
        this.isLoading = false;
        this.isLoadingMore = false;
      }
    });
  }

  onSortChange(value: string) {
    this.selectedSort = value;
    this.resetPosts();
  }

  onSearchChange(search: string) {
    this.filters.search = search;
    this.searchSubject.next(search);
  }

  toggleCategory(categoryId: number) {
    const index = this.filters.categories?.indexOf(categoryId) ?? -1;
    if (index === -1) {
      this.filters.categories = [...(this.filters.categories || []), categoryId];
    } else {
      this.filters.categories = this.filters.categories?.filter(id => id !== categoryId);
    }
    this.currentPage = 1;
    this.loadPosts();
  }

  toggleTag(tagId: number) {
    const index = this.filters.tags?.indexOf(tagId) ?? -1;
    if (index === -1) {
      this.filters.tags = [...(this.filters.tags || []), tagId];
    } else {
      this.filters.tags = this.filters.tags?.filter(id => id !== tagId);
    }
    this.currentPage = 1;
    this.loadPosts();
  }

  isCategorySelected(categoryId: number): boolean {
    return this.filters.categories?.includes(categoryId) ?? false;
  }

  isTagSelected(tagId: number): boolean {
    return this.filters.tags?.includes(tagId) ?? false;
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

  getPostCategories(post: BlogPost) {
    return post.attributes.categories?.data || [];
  }

  getPostTags(post: BlogPost) {
    return post.attributes.tags?.data || [];
  }
  getPostTagNames(post: BlogPost): string {
    return this.getPostTags(post).map(tag => tag.attributes.name).join(', ');
  }
  loadCategories() {
    this.blogService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }
  
  loadTags() {
    this.blogService.getTags().subscribe({
      next: (response) => {
        this.tags = response.data;
      },
      error: (error) => {
        console.error('Error loading tags:', error);
      }
    });
  }
}
