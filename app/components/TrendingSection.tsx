import { BlogPost } from '@/types';
import TrendingCard from './TrendingCard';

interface TrendingSectionProps {
  posts: BlogPost[];
}

export default function TrendingSection({ posts }: TrendingSectionProps) {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🔥</span>
            <h2 className="text-4xl font-serif font-bold text-white">Trending Now</h2>
          </div>
          <p className="text-slate-400">Most read this week across all categories</p>
          <div className="h-1 w-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mt-4"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.slice(0, 7).map((post, idx) => (
            <TrendingCard key={post.id} post={post} rank={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
