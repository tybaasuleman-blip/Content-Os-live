import { BlogPost } from '@/types';
import Image from 'next/image';
import { formatDateTime, generateArticleMetrics } from '@/lib/content-utilities';
import ShareButtons from './ShareButtons';
import Link from 'next/link';

interface ArticleHeaderProps {
  post: BlogPost;
  url: string;
}

export default function ArticleHeader({ post, url }: ArticleHeaderProps) {
  const metrics = generateArticleMetrics(post);

  return (
    <header className="border-b border-slate-800">
      {/* Featured Image */}
      {post.featured_image && (
        <div className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900 mb-12">
          <Image
            src={post.featured_image}
            alt={post.featured_image_alt || post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 pb-12">
        {/* Category & Metadata */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Link
            href={`/category/${post.category?.toLowerCase()}`}
            className="inline-block px-3 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full text-xs font-semibold text-purple-200 border border-purple-500/30 hover:border-purple-500/50 transition"
          >
            {post.category}
          </Link>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <span>📖</span> {metrics.reading_time} min read
            </span>
            <span className="flex items-center gap-1">
              <span>📝</span> {metrics.word_count.toLocaleString()} words
            </span>
            {metrics.image_count > 0 && (
              <span className="flex items-center gap-1">
                <span>🖼️</span> {metrics.image_count} images
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
            {post.excerpt}
          </p>
        )}

        {/* Author & Date */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-8 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
              AI
            </div>
            <div>
              <p className="font-semibold text-white">Content OS</p>
              <p className="text-sm text-slate-400">AI-Generated Insights</p>
            </div>
          </div>

          <div className="sm:ml-auto text-sm text-slate-400">
            <p>Published: {formatDateTime(post.created_at)}</p>
            {post.updated_at && post.updated_at !== post.created_at && (
              <p>Updated: {formatDateTime(post.updated_at)}</p>
            )}
          </div>
        </div>

        {/* Share Buttons */}
        <div className="mt-8">
          <ShareButtons
            title={post.title}
            url={url}
            hashtags={post.tags || []}
          />
        </div>
      </div>
    </header>
  );
}
