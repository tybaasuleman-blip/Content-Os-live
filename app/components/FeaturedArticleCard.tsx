import { BlogPost } from '@/types';
import Link from 'next/link';
import { formatDate } from '@/lib/content-utilities';
import Image from 'next/image';

interface FeaturedArticleCardProps {
  post: BlogPost;
}

export default function FeaturedArticleCard({ post }: FeaturedArticleCardProps) {
  return (
    <article className="group cursor-pointer overflow-hidden rounded-xl border border-slate-700 bg-gradient-to-br from-slate-900/50 to-slate-950 transition-all duration-300 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20">
      <div className="grid md:grid-cols-2 gap-0">
        {/* Featured Image */}
        <div className="relative h-64 md:h-full min-h-96 overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900">
          {post.featured_image ? (
            <Image
              src={post.featured_image}
              alt={post.featured_image_alt || post.title}
              fill
              className="object-cover group-hover:scale-110 transition duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
              <span className="text-6xl">📚</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between p-8 md:p-10">
          <div>
            {/* Category Badge */}
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full text-xs font-semibold text-purple-200 border border-purple-500/30">
                Featured: {post.category}
              </span>
              <span className="text-xs text-slate-400">{post.reading_time || 5} min read</span>
            </div>

            {/* Title */}
            <Link href={`/blog/${post.slug}`}>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition">
                {post.title}
              </h3>
            </Link>

            {/* Excerpt */}
            <p className="text-slate-300 text-lg leading-relaxed mb-6 line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-700">
            <div className="text-xs text-slate-400">
              {formatDate(post.created_at)}
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="text-purple-400 hover:text-pink-400 font-semibold text-sm flex items-center gap-2 group/arrow transition"
            >
              Read Story
              <span className="text-lg group-hover/arrow:translate-x-1 transition transform">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
