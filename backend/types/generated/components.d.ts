import type { Schema, Attribute } from '@strapi/strapi';

export interface SharedSeo extends Schema.Component {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    description: 'SEO metadata for content';
  };
  attributes: {
    metaTitle: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaDescription: Attribute.Text &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Attribute.Media;
    metaRobots: Attribute.String & Attribute.DefaultTo<'index,follow'>;
    structuredData: Attribute.JSON;
    canonicalURL: Attribute.String;
  };
}

export interface SharedSocialShare extends Schema.Component {
  collectionName: 'components_shared_social_shares';
  info: {
    displayName: 'Social Share';
    description: 'Social media sharing metadata';
  };
  attributes: {
    socialTitle: Attribute.String &
      Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    socialDescription: Attribute.Text &
      Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    socialImage: Attribute.Media;
    twitterUsername: Attribute.String;
    twitterCardType: Attribute.Enumeration<
      ['summary', 'summary_large_image', 'app', 'player']
    > &
      Attribute.DefaultTo<'summary_large_image'>;
    enableAutoShare: Attribute.Boolean & Attribute.DefaultTo<false>;
    shareOnTwitter: Attribute.Boolean & Attribute.DefaultTo<true>;
    shareOnLinkedIn: Attribute.Boolean & Attribute.DefaultTo<true>;
    shareOnFacebook: Attribute.Boolean & Attribute.DefaultTo<true>;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'shared.seo': SharedSeo;
      'shared.social-share': SharedSocialShare;
    }
  }
}
