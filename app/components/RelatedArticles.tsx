import { BlogPost } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/content-utilities';

interface RelatedArticlesProps {
  articles: BlogPost[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="py-12 border-t border-slate-800">
      <h2 className="text-3xl font-serif font-bold text-white mb-8">Related Articles</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.slice(0, 4).map((article) => (
          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className="group rounded-lg border border-slate-700 overflow-hidden bg-gradient-to-br from-slate-900/30 to-slate-950 hover:border-purple-500/50 transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-40 overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900">
              {article.featured_image ? (
                <Image
                  src={article.featured_image}
                  alt={article.featured_image_alt || article.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-3xl opacity-30">📝</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <span className="text-xs font-semibold text-purple-400 uppercase">{article.category}</span>
              <h3 className="font-bold text-white text-sm mt-2 mb-3 line-clamp-2 group-hover:text-purple-300 transition">
                {article.title}
              </h3>
              <div className="text-xs text-slate-500">{formatDate(article.created_at)}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
