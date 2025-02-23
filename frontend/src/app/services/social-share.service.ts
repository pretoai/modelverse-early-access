import { Injectable } from '@angular/core';
import { BlogPost } from './blog.service';

@Injectable({
  providedIn: 'root'
})
export class SocialShareService {
  share(platform: 'twitter' | 'facebook' | 'linkedin', post: BlogPost) {
    const url = encodeURIComponent(`${window.location.origin}/blog/${post.attributes.slug}`);
    const title = encodeURIComponent(post.attributes.socialShare?.socialTitle || post.attributes.title);
    const description = encodeURIComponent(post.attributes.socialShare?.socialDescription || post.attributes.description);

    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        if (post.attributes.socialShare?.twitterUsername) {
          shareUrl += `&via=${post.attributes.socialShare.twitterUsername}`;
        }
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}&summary=${description}`;
        break;
    }

    // Open in a new window
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}
