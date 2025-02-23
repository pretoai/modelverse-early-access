import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface BlogPost {
  id: number;
  attributes: {
    title: string;
    slug: string;
    content: string;
    description: string;
    publishedAt: string;
    coverImage: {
      data: {
        attributes: {
          url: string;
        }
      }
    };
    author: {
      data: {
        attributes: {
          name: string;
          avatar: {
            data: {
              attributes: {
                url: string;
              }
            }
          }
        }
      }
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private apiUrl = `${environment.strapiUrl}/api`;

  constructor(private http: HttpClient) {}

  getBlogs(page: number = 1, pageSize: number = 9): Observable<{ data: BlogPost[], meta: any }> {
    return this.http.get<{ data: BlogPost[], meta: any }>(`${this.apiUrl}/articles`, {
      params: {
        'pagination[page]': page.toString(),
        'pagination[pageSize]': pageSize.toString(),
        'populate': '*',
        'sort': 'publishedAt:desc'
      }
    });
  }

  getBlogBySlug(slug: string): Observable<{ data: BlogPost }> {
    return this.http.get<{ data: BlogPost }>(`${this.apiUrl}/articles`, {
      params: {
        'filters[slug][$eq]': slug,
        'populate': '*'
      }
    });
  }
}
