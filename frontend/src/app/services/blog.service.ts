import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface StrapiImage {
  data?: {
    attributes?: {
      url: string;
      alternativeText?: string;
      caption?: string;
      width?: number;
      height?: number;
    };
  } | null;
}

export interface Category {
  id: number;
  attributes: {
    name: string;
    slug: string;
    description?: string;
  };
}

export interface Tag {
  id: number;
  attributes: {
    name: string;
    slug: string;
  };
}

export interface SEO {
  metaTitle: string;
  metaDescription: string;
  metaImage?: StrapiImage;
  metaRobots: string;
  structuredData?: any;
  canonicalURL?: string;
}

export interface SocialShare {
  socialTitle?: string;
  socialDescription?: string;
  socialImage?: StrapiImage;
  twitterUsername?: string;
  twitterCardType: 'summary' | 'summary_large_image' | 'app' | 'player';
  enableAutoShare: boolean;
  shareOnTwitter: boolean;
  shareOnLinkedIn: boolean;
  shareOnFacebook: boolean;
}

export interface BlogPost {
  id: number;
  attributes: {
    title: string;
    description: string;
    content: string;
    slug: string;
    featured: boolean;
    readingTime: number;
    publishedAt: string;
    views?: number;
    coverImage?: StrapiImage | null;
    author?: {
      data?: {
        attributes: {
          name: string;
          avatar?: StrapiImage | null;
        };
      } | null;
    } | null;
    categories?: {
      data: Category[];
    } | null;
    tags?: {
      data: Tag[];
    } | null;
    seo: SEO;
    socialShare?: SocialShare | null;
  };
}

export interface BlogFilters {
  search?: string;
  categories?: number[];
  tags?: number[];
  featured?: boolean;
  sortBy?: 'publishedAt' | 'views' | 'title';
  sortOrder?: 'asc' | 'desc';
}

const MOCK_POSTS: BlogPost[] = [
  {
    id: 1,
    attributes: {
      title: 'Getting Started with AI Model Development',
      description: 'Learn the fundamentals of AI model development and best practices for deployment.',
      content: 'Full content here...',
      slug: 'getting-started-with-ai',
      featured: true,
      readingTime: 5,
      publishedAt: new Date().toISOString(),
      coverImage: {
        data: {
          attributes: {
            url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
            alternativeText: 'AI Development',
            width: 1920,
            height: 1080
          }
        }
      },
      author: {
        data: {
          attributes: {
            name: 'John Doe',
            avatar: {
              data: {
                attributes: {
                  url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
                  alternativeText: 'John Doe'
                }
              }
            }
          }
        }
      },
      categories: {
        data: [
          {
            id: 1,
            attributes: {
              name: 'AI Development',
              slug: 'ai-development',
              description: 'Articles about AI development'
            }
          }
        ]
      },
      tags: {
        data: [
          {
            id: 1,
            attributes: {
              name: 'Machine Learning',
              slug: 'machine-learning'
            }
          }
        ]
      },
      seo: {
        metaTitle: 'Getting Started with AI Model Development | Preto.ai',
        metaDescription: 'Learn the fundamentals of AI model development and best practices for deployment in this comprehensive guide.',
        metaRobots: 'index,follow',
        canonicalURL: 'https://preto.ai/blog/getting-started-with-ai'
      },
      socialShare: {
        socialTitle: 'AI Model Development Guide',
        socialDescription: 'Master the basics of AI development with our comprehensive guide',
        twitterCardType: 'summary_large_image',
        enableAutoShare: true,
        shareOnTwitter: true,
        shareOnLinkedIn: true,
        shareOnFacebook: true
      }
    }
  }
];

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private apiUrl = `${environment.strapiUrl}/api`;
  private useMockData = true;

  constructor(private http: HttpClient) {}

  getFeaturedBlogs(): Observable<{ data: BlogPost[] }> {
    if (this.useMockData) {
      const featuredPosts = MOCK_POSTS.filter(post => post.attributes.featured);
      return of({ data: featuredPosts });
    }

    return this.http.get<{ data: BlogPost[] }>(`${this.apiUrl}/blog-posts`, {
      params: {
        'filters[featured][$eq]': 'true',
        'pagination[limit]': '5',
        'populate[0]': 'coverImage',
        'populate[1]': 'author',
        'populate[2]': 'author.avatar',
        'populate[3]': 'categories',
        'sort[0]': 'publishedAt:desc'
      }
    });
  }

  getBlogs(
    page: number = 1, 
    pageSize: number = 9,
    filters?: BlogFilters
  ): Observable<{ data: BlogPost[], meta: any }> {
    if (this.useMockData) {
      let filteredPosts = [...MOCK_POSTS];
      
      if (filters) {
        if (filters.search) {
          const search = filters.search.toLowerCase();
          filteredPosts = filteredPosts.filter(post => 
            post.attributes.title.toLowerCase().includes(search) ||
            post.attributes.description.toLowerCase().includes(search)
          );
        }
        
        if (filters.categories?.length) {
          filteredPosts = filteredPosts.filter(post =>
            post.attributes.categories?.data?.some(cat => 
              filters.categories?.includes(cat.id)
            )
          );
        }
        
        if (filters.tags?.length) {
          filteredPosts = filteredPosts.filter(post =>
            post.attributes.tags?.data?.some(tag => 
              filters.tags?.includes(tag.id)
            )
          );
        }
        
        if (filters.featured !== undefined) {
          filteredPosts = filteredPosts.filter(post => 
            post.attributes.featured === filters.featured
          );
        }

        // Apply sorting
        if (filters.sortBy) {
          filteredPosts.sort((a, b) => {
            let valueA: any;
            let valueB: any;

            switch (filters.sortBy) {
              case 'publishedAt':
                valueA = new Date(a.attributes.publishedAt).getTime();
                valueB = new Date(b.attributes.publishedAt).getTime();
                break;
              case 'views':
                valueA = a.attributes.views || 0;
                valueB = b.attributes.views || 0;
                break;
              case 'title':
                valueA = a.attributes.title.toLowerCase();
                valueB = b.attributes.title.toLowerCase();
                break;
              default:
                return 0;
            }

            const sortOrder = filters.sortOrder === 'desc' ? -1 : 1;
            return (valueA > valueB ? 1 : -1) * sortOrder;
          });
        }
      }

      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginatedPosts = filteredPosts.slice(start, end);

      return of({
        data: paginatedPosts,
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount: Math.ceil(filteredPosts.length / pageSize),
            total: filteredPosts.length
          }
        }
      });
    }

    const params: any = {
      'pagination[page]': page.toString(),
      'pagination[pageSize]': pageSize.toString(),
      'populate[0]': 'coverImage',
      'populate[1]': 'author',
      'populate[2]': 'author.avatar',
      'populate[3]': 'categories',
      'populate[4]': 'tags',
      'populate[5]': 'seo',
      'populate[6]': 'seo.metaImage',
      'populate[7]': 'socialShare',
      'populate[8]': 'socialShare.socialImage'
    };

    if (filters) {
      if (filters.search) {
        params['filters[$or][0][title][$containsi]'] = filters.search;
        params['filters[$or][1][description][$containsi]'] = filters.search;
      }

      if (filters.categories?.length) {
        params['filters[categories][id][$in]'] = filters.categories.join(',');
      }

      if (filters.tags?.length) {
        params['filters[tags][id][$in]'] = filters.tags.join(',');
      }

      if (filters.featured !== undefined) {
        params['filters[featured][$eq]'] = filters.featured;
      }

      if (filters.sortBy) {
        params['sort[0]'] = `${filters.sortBy}:${filters.sortOrder || 'desc'}`;
      } else {
        params['sort[0]'] = 'publishedAt:desc';
      }
    }

    return this.http.get<{ data: BlogPost[], meta: any }>(`${this.apiUrl}/blog-posts`, { params });
  }

  getCategories(): Observable<{ data: Category[] }> {
    if (this.useMockData) {
      return of({
        data: [
          {
            id: 1,
            attributes: {
              name: 'AI Development',
              slug: 'ai-development',
              description: 'Articles about AI development'
            }
          },
          {
            id: 2,
            attributes: {
              name: 'Machine Learning',
              slug: 'machine-learning',
              description: 'Machine learning topics'
            }
          }
        ]
      });
    }

    return this.http.get<{ data: Category[] }>(`${this.apiUrl}/categories`, {
      params: {
        'sort[0]': 'name:asc'
      }
    });
  }

  getTags(): Observable<{ data: Tag[] }> {
    if (this.useMockData) {
      return of({
        data: [
          {
            id: 1,
            attributes: {
              name: 'Machine Learning',
              slug: 'machine-learning'
            }
          },
          {
            id: 2,
            attributes: {
              name: 'Neural Networks',
              slug: 'neural-networks'
            }
          }
        ]
      });
    }

    return this.http.get<{ data: Tag[] }>(`${this.apiUrl}/tags`, {
      params: {
        'sort[0]': 'name:asc'
      }
    });
  }

  getBlogBySlug(slug: string): Observable<{ data: BlogPost }> {
    if (this.useMockData) {
      const post = MOCK_POSTS.find(p => p.attributes.slug === slug);
      return of({ data: post! });
    }

    return this.http.get<{ data: BlogPost }>(`${this.apiUrl}/blog-posts`, {
      params: {
        'filters[slug][$eq]': slug,
        'populate[0]': 'coverImage',
        'populate[1]': 'author',
        'populate[2]': 'author.avatar',
        'populate[3]': 'categories',
        'populate[4]': 'tags',
        'populate[5]': 'seo',
        'populate[6]': 'seo.metaImage',
        'populate[7]': 'socialShare',
        'populate[8]': 'socialShare.socialImage'
      }
    });
  }
}
