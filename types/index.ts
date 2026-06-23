// Premium Editorial Platform Types

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  featured_image_alt?: string;
  reading_time?: number;
  tags?: string[];
  seo_title?: string;
  seo_description?: string;
  is_featured?: boolean;
  internal_links?: InternalLink[];
  external_links?: ExternalLink[];
  image_prompts?: ImagePrompt[];
  view_count?: number;
  created_at: string;
  updated_at?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  created_at?: string;
}

export interface ExternalLink {
  url: string;
  title: string;
  authority_score?: number;
  position?: 'intro' | 'body' | 'end';
}

export interface InternalLink {
  post_id: number;
  anchor_text: string;
}

export interface ImagePrompt {
  position: 'featured' | 'inline';
  prompt: string;
  image_url?: string;
  section?: string;
}

export interface RelatedContent {
  id: number;
  post_id: number;
  related_post_id: number;
  link_type: 'internal' | 'external';
  anchor_text: string;
}

export interface GeneratedContent {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  seo_title: string;
  seo_description: string;
  featured_image_prompt: string;
  inline_image_prompts: string[];
  external_links: ExternalLink[];
  internal_link_suggestions: string[];
  reading_time: number;
}

export interface AIResponse {
  content?: string;
  error?: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: 1 | 2 | 3;
  children?: TableOfContentsItem[];
}

export interface ArticleMetrics {
  reading_time: number;
  word_count: number;
  internal_links_count: number;
  external_links_count: number;
  image_count: number;
}

export interface ShareData {
  url: string;
  title: string;
  text?: string;
  hashtags?: string[];
}

export interface MonetizationZone {
  id: 'intro' | 'mid' | 'end' | 'sidebar';
  type: 'ad' | 'affiliate' | 'signup';
  enabled: boolean;
  content?: {
    book?: string;
    course?: string;
    tool?: string;
  };
}
