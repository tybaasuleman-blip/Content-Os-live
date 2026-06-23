import { BlogPost, Category } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/content-utilities';

interface CategorySectionProps {
  category: Category;
  posts: BlogPost[];
}

export default function CategorySection({ category, posts }: CategorySectionProps) {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Category Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <h2 className="text-4xl font-serif font-bold text-white">{category.name}</h2>
              <p className="text-slate-400 mt-1">{category.description}</p>
            </div>
          </div>
          <div
            className="h-1 w-16 rounded-full"
            style={{ background: category.color || '#a78bfa' }}
          ></div>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-lg border border-slate-700 overflow-hidden bg-gradient-to-br from-slate-900/30 to-slate-950 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900">
                {post.featured_image ? (
                  <Image
                    src={post.featured_image}
                    alt={post.featured_image_alt || post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl opacity-30">📄</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-white text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>{post.reading_time || 5} min read</span>
                  <span>{formatDate(post.created_at)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <Link
          href={`/category/${category.slug}`}
          className="inline-flex items-center gap-2 px-6 py-3 border border-purple-500/30 rounded-lg text-purple-400 hover:bg-purple-500/10 hover:border-purple-500/50 transition font-semibold"
        >
          View All {category.name}
          <span className="text-lg">→</span>
        </Link>
      </div>
    </section>
  );
}
