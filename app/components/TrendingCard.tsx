import { BlogPost } from '@/types';
import Link from 'next/link';
import { formatDate } from '@/lib/content-utilities';
import Image from 'next/image';

interface TrendingCardProps {
  post: BlogPost;
  rank: number;
}

export default function TrendingCard({ post, rank }: TrendingCardProps) {
  return (
    <article className="group flex flex-col h-full border border-slate-700 rounded-lg bg-gradient-to-br from-slate-900/50 to-slate-950 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
      {/* Rank Badge */}
      <div className="absolute top-3 left-3 z-10 w-10 h-10 flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-bold text-white text-sm">
        {rank}
      </div>

      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900">
        {post.featured_image ? (
          <Image
            src={post.featured_image}
            alt={post.featured_image_alt || post.title}
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
            <span className="text-4xl opacity-50">📖</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-block px-2 py-1 bg-purple-500/20 rounded text-xs font-semibold text-purple-200 border border-purple-500/30">
            {post.category}
          </span>
          <span className="text-xs text-slate-400">{post.reading_time || 5} min</span>
        </div>

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition">
            {post.title}
          </h3>
        </Link>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
          <span className="text-xs text-slate-400">{formatDate(post.created_at)}</span>
          <Link
            href={`/blog/${post.slug}`}
            className="text-purple-400 hover:text-pink-400 text-sm font-semibold transition"
          >
            →
          </Link>
        </div>
      </div>
    </article>
  );
}
