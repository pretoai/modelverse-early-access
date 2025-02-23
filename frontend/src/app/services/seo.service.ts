import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { BlogPost } from './blog.service';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(
    private meta: Meta,
    private title: Title
  ) {}

  setMetaTags(post: BlogPost) {
    const seo = post.attributes.seo;
    const social = post.attributes.socialShare;
    const url = `${window.location.origin}/blog/${post.attributes.slug}`;

    // Set page title
    this.title.setTitle(seo.metaTitle);

    // Set meta description
    this.meta.updateTag({ 
      name: 'description', 
      content: seo.metaDescription 
    });

    // Set robots
    this.meta.updateTag({ 
      name: 'robots', 
      content: seo.metaRobots 
    });

    // Set canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: seo.canonicalURL || url
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: social?.socialTitle || seo.metaTitle 
    });
    this.meta.updateTag({ 
      property: 'og:description', 
      content: social?.socialDescription || seo.metaDescription 
    });
    this.meta.updateTag({ 
      property: 'og:url', 
      content: url 
    });
    this.meta.updateTag({ 
      property: 'og:type', 
      content: 'article' 
    });
    // this.meta.updateTag({ 
    //   property: 'og:image', 
    //   content: social?.socialImage?.data?.attributes.url || 
    //            seo.metaImage?.data?.attributes.url || 
    //            post.attributes.coverImage?.data?.attributes.url 
    // });

    // Twitter Card tags
    this.meta.updateTag({ 
      name: 'twitter:card', 
      content: social?.twitterCardType || 'summary_large_image' 
    });
    if (social?.twitterUsername) {
      this.meta.updateTag({ 
        name: 'twitter:site', 
        content: `@${social.twitterUsername}` 
      });
    }
    this.meta.updateTag({ 
      name: 'twitter:title', 
      content: social?.socialTitle || seo.metaTitle 
    });
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: social?.socialDescription || seo.metaDescription 
    });
    // this.meta.updateTag({ 
    //   name: 'twitter:image', 
    //   content: social?.socialImage?.data?.attributes.url || 
    //            seo.metaImage?.data?.attributes.url || 
    //            post.attributes.coverImage?.data?.attributes.url 
    // });

    // Article specific meta tags
    this.meta.updateTag({ 
      property: 'article:published_time', 
      content: post.attributes.publishedAt 
    });
    // this.meta.updateTag({ 
    //   property: 'article:author', 
    //   content: post.attributes.author?.data?.attributes.name 
    // });
    post.attributes.categories?.data.forEach(category => {
      this.meta.updateTag({ 
        property: 'article:section', 
        content: category.attributes.name 
    });
    });
    post.attributes.tags?.data.forEach(tag => {
      this.meta.updateTag({ 
        property: 'article:tag', 
        content: tag.attributes.name 
      });
    });

    // If structured data is provided, add it
    if (seo.structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(seo.structuredData);
      document.head.appendChild(script);
    }
  }

  clearMetaTags() {
    // Remove all meta tags we might have set
    this.meta.removeTag('name="description"');
    this.meta.removeTag('name="robots"');
    this.meta.removeTag('rel="canonical"');
    this.meta.removeTag('property="og:title"');
    this.meta.removeTag('property="og:description"');
    this.meta.removeTag('property="og:url"');
    this.meta.removeTag('property="og:type"');
    this.meta.removeTag('property="og:image"');
    this.meta.removeTag('name="twitter:card"');
    this.meta.removeTag('name="twitter:site"');
    this.meta.removeTag('name="twitter:title"');
    this.meta.removeTag('name="twitter:description"');
    this.meta.removeTag('name="twitter:image"');
    this.meta.removeTag('property="article:published_time"');
    this.meta.removeTag('property="article:author"');
    this.meta.removeTag('property="article:section"');
    this.meta.removeTag('property="article:tag"');

    // Remove any structured data scripts
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    scripts.forEach(script => script.remove());
  }
}
