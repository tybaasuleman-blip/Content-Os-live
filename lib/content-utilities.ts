import { supabase } from './supabase';
import { BlogPost, Category, TableOfContentsItem } from '@/types';

/**
 * Fetch all categories
 */
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  return data || [];
}

/**
 * Fetch posts with optional filtering and sorting
 */
export async function getPosts(options?: {
  category?: string;
  limit?: number;
  offset?: number;
  sortBy?: 'created_at' | 'view_count' | 'is_featured';
  ascending?: boolean;
  featured_only?: boolean;
}): Promise<{ posts: BlogPost[]; total: number }> {
  let query = supabase.from('posts').select('*', { count: 'exact' });

  if (options?.category && options.category !== 'all') {
    query = query.eq('category', options.category);
  }

  if (options?.featured_only) {
    query = query.eq('is_featured', true);
  }

  const sortBy = options?.sortBy || 'created_at';
  query = query.order(sortBy, { ascending: options?.ascending ?? false });

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('Error fetching posts:', error);
    return { posts: [], total: 0 };
  }

  return {
    posts: data || [],
    total: count || 0,
  };
}

/**
 * Get trending posts (most viewed in last 30 days)
 */
export async function getTrendingPosts(limit: number = 7): Promise<BlogPost[]> {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .gte('created_at', thirtyDaysAgo)
    .order('view_count', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching trending posts:', error);
    return [];
  }

  return data || [];
}

/**
 * Get featured article (first featured post)
 */
export async function getFeaturedPost(): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error('Error fetching featured post:', error);
    return null;
  }

  return data;
}

/**
 * Get posts by category with limit
 */
export async function getPostsByCategory(category: string, limit: number = 3): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching posts by category:', error);
    return [];
  }

  return data || [];
}

/**
 * Calculate reading time from word count
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Generate table of contents from HTML content
 */
export function generateTableOfContents(htmlContent: string): TableOfContentsItem[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const headings = doc.querySelectorAll('h2, h3, h4');

  const toc: TableOfContentsItem[] = [];
  let currentH2: TableOfContentsItem | null = null;

  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName[1]) as 1 | 2 | 3;
    const title = heading.textContent || `Section ${index}`;
    const id = `heading-${index}`;

    if (level === 2) {
      currentH2 = {
        id,
        title,
        level: 2,
        children: [],
      };
      toc.push(currentH2);
    } else if (level === 3 && currentH2) {
      currentH2.children = currentH2.children || [];
      currentH2.children.push({
        id,
        title,
        level: 3,
      });
    }
  });

  return toc;
}

/**
 * Generate article metrics
 */
export function generateArticleMetrics(post: BlogPost) {
  const wordCount = post.content.split(/\s+/).length;
  const internalLinksCount = post.internal_links?.length || 0;
  const externalLinksCount = post.external_links?.length || 0;
  const imageCount = (post.featured_image ? 1 : 0) + (post.image_prompts?.length || 0);

  return {
    reading_time: post.reading_time || calculateReadingTime(post.content),
    word_count: wordCount,
    internal_links_count: internalLinksCount,
    external_links_count: externalLinksCount,
    image_count: imageCount,
  };
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format date with time
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Increment post view count
 */
export async function incrementViewCount(postId: number): Promise<void> {
  try {
    const { data: post } = await supabase
      .from('posts')
      .select('view_count')
      .eq('id', postId)
      .single();

    const newCount = (post?.view_count || 0) + 1;

    await supabase
      .from('posts')
      .update({ view_count: newCount })
      .eq('id', postId);
  } catch (error) {
    console.error('Error incrementing view count:', error);
  }
}

/**
 * Get related articles based on category and tags
 */
export async function getRelatedArticles(
  currentPostId: number,
  category: string,
  tags?: string[],
  limit: number = 4
): Promise<BlogPost[]> {
  let query = supabase
    .from('posts')
    .select('*')
    .eq('category', category)
    .neq('id', currentPostId)
    .order('created_at', { ascending: false })
    .limit(limit);

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching related articles:', error);
    return [];
  }

  return data || [];
}

/**
 * Extract excerpt from HTML content
 */
export function extractExcerpt(htmlContent: string, length: number = 160): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const text = doc.body.textContent || '';
  return text.substring(0, length).trim() + (text.length > length ? '...' : '');
}
