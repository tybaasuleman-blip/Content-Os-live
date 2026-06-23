import { BlogPost } from '@/types';
import Link from 'next/link';

interface HeroProps {
  featuredPost: BlogPost | null;
}

export default function Hero({ featuredPost }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900/50 to-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="max-w-3xl animate-fadeIn">
          <p className="text-purple-400 font-semibold text-sm tracking-wider uppercase mb-4">
            AI-Powered Psychology & Growth
          </p>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-white">
            {featuredPost?.title || 'Explore the Psychology Behind Human Behavior'}
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
            {featuredPost?.excerpt ||
              'Deep insights into psychology, relationships, emotional intelligence, and personal growth. Powered by AI, written for humans.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={featuredPost ? `/blog/${featuredPost.slug}` : '#featured'}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white text-center hover:shadow-lg hover:shadow-purple-500/50 transition hover:scale-105 transform"
            >
              {featuredPost ? 'Read Featured Story' : 'Explore Insights'}
            </Link>

            <button className="px-8 py-4 border-2 border-purple-500/30 rounded-lg font-semibold text-purple-300 hover:bg-purple-500/10 transition hover:border-purple-500/50">
              Subscribe for Daily Insights
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-purple-400">✓</span>
              <span className="text-slate-400 text-sm">AI-Generated & Fact-Checked</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">✓</span>
              <span className="text-slate-400 text-sm">100% SEO Optimized</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">✓</span>
              <span className="text-slate-400 text-sm">Weekly New Insights</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
