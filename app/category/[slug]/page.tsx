import { getCategories, getPosts } from '@/lib/content-utilities';
import Navigation from '@/app/components/Navigation';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/content-utilities';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: {
    slug: string;
  };
  searchParams: {
    page?: string;
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const page = parseInt(searchParams.page || '1');
  const perPage = 12;
  const offset = (page - 1) * perPage;

  const { posts, total } = await getPosts({
    category: category.slug,
    limit: perPage,
    offset,
    ascending: false,
  });

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <Navigation categories={categories} />

      {/* Category Header */}
      <header className="border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950/50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-white">{category.name}</h1>
              <p className="text-slate-400 text-lg mt-2">{category.description}</p>
            </div>
          </div>

          <div
            className="h-1 w-20 rounded-full mt-6"
            style={{ background: category.color || '#a78bfa' }}
          ></div>

          <p className="text-slate-400 mt-6 text-lg">
            Showing <strong>{total}</strong> articles in this category
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Sort/Filter Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12 pb-8 border-b border-slate-800">
          <div className="text-slate-400">
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </div>

          <div className="flex gap-2">
            <select className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-purple-500 transition">
              <option>Latest</option>
              <option>Most Viewed</option>
              <option>Trending</option>
            </select>
          </div>
        </div>

        {/* Posts Grid */}
        {posts && posts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-lg border border-slate-700 overflow-hidden bg-gradient-to-br from-slate-900/30 to-slate-950 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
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
                  <div className="p-6">
                    <p className="text-xs font-semibold text-purple-400 uppercase mb-2">Featured</p>
                    <h3 className="font-bold text-white text-xl mb-3 line-clamp-2 group-hover:text-purple-300 transition">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                    <div className="flex justify-between items-center text-xs text-slate-500 pt-4 border-t border-slate-700">
                      <span>{post.reading_time || 5} min read</span>
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 py-12">
                {page > 1 && (
                  <Link
                    href={`/category/${category.slug}?page=${page - 1}`}
                    className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-purple-500 hover:text-purple-300 transition"
                  >
                    ← Previous
                  </Link>
                )}

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <Link
                      key={pageNum}
                      href={`/category/${category.slug}?page=${pageNum}`}
                      className={`px-4 py-2 rounded-lg transition ${
                        pageNum === page
                          ? 'bg-purple-500 text-white'
                          : 'border border-slate-700 text-slate-300 hover:border-purple-500 hover:text-purple-300'
                      }`}
                    >
                      {pageNum}
                    </Link>
                  );
                })}

                {page < totalPages && (
                  <Link
                    href={`/category/${category.slug}?page=${page + 1}`}
                    className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-purple-500 hover:text-purple-300 transition"
                  >
                    Next →
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg mb-4">No articles found in this category.</p>
            <Link href="/" className="text-purple-400 hover:text-purple-300 font-semibold">
              ← Back to home
            </Link>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>© 2026 Content OS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
