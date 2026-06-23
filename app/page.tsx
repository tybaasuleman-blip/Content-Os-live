import { getCategories, getPosts, getTrendingPosts, getFeaturedPost, getPostsByCategory } from '@/lib/content-utilities';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedArticleCard from './components/FeaturedArticleCard';
import TrendingSection from './components/TrendingSection';
import CategorySection from './components/CategorySection';
import SubscribeForm from './components/SubscribeForm';
import Link from 'next/link';

export default async function Home() {
  // Fetch all data in parallel
  const [categories, trendingPosts, featuredPost, allPosts] = await Promise.all([
    getCategories(),
    getTrendingPosts(7),
    getFeaturedPost(),
    getPosts({ limit: 100, ascending: false }),
  ]);

  // Get posts by category
  const categoryPosts: Record<string, any[]> = {};
  for (const category of categories) {
    const { posts } = await getPosts({
      category: category.slug,
      limit: 3,
      ascending: false,
    });
    categoryPosts[category.slug] = posts;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <Navigation categories={categories} />

      {/* Hero Section */}
      <Hero featuredPost={featuredPost} />

      <main>
        {/* Featured Article */}
        {featuredPost && (
          <section className="py-16 border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-serif font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-3xl">⭐</span> Featured Story
              </h2>
              <FeaturedArticleCard post={featuredPost} />
            </div>
          </section>
        )}

        {/* Trending Section */}
        {trendingPosts.length > 0 && <TrendingSection posts={trendingPosts} />}

        {/* Category Sections */}
        {categories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            posts={categoryPosts[category.slug] || []}
          />
        ))}

        {/* Email CTA */}
        <section className="py-16 border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-6">
            <SubscribeForm title="Never Miss a Psychology Insight" />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column */}
              <div>
                <h2 className="text-4xl font-serif font-bold text-white mb-6">
                  Welcome to Content OS
                </h2>

                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  Content OS is an <strong>AI-powered editorial platform</strong> delivering premium psychology and self-improvement insights. Every article is researched, optimized for SEO, and designed for maximum engagement.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed mb-8">
                  We combine cutting-edge AI technology with editorial excellence to bring you content that informs, inspires, and transforms your understanding of psychology and human behavior.
                </p>

                <div className="space-y-4">
                  {[
                    'AI-Generated using GPT-4 for accuracy',
                    'Fact-checked and research-backed',
                    '100% SEO optimized for search engines',
                    'Updated weekly with fresh insights',
                    'Designed for mobile & desktop',
                    'Privacy-first, ad-light experience',
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-purple-400 font-bold text-xl flex-shrink-0">✓</span>
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Tech Stack */}
                <div className="border border-purple-500/30 rounded-lg p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/10">
                  <h3 className="text-2xl font-bold text-white mb-6">Powered By</h3>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-purple-400 uppercase mb-2">Frontend</p>
                      <p className="text-slate-300">Next.js 15 App Router</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-purple-400 uppercase mb-2">Database</p>
                      <p className="text-slate-300">Supabase PostgreSQL</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-purple-400 uppercase mb-2">AI Engine</p>
                      <p className="text-slate-300">OpenAI GPT-4 + DALL-E 3</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-purple-400 uppercase mb-2">Styling</p>
                      <p className="text-slate-300">Tailwind CSS</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-purple-400 uppercase mb-2">Scheduling</p>
                      <p className="text-slate-300">Node.js Cron</p>
                    </div>
                  </div>
                </div>

                {/* Stats Card */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 rounded-lg border border-purple-500/20 bg-purple-500/5">
                    <p className="text-3xl font-bold text-purple-400 mb-1">
                      {allPosts.posts?.length || 0}
                    </p>
                    <p className="text-sm text-slate-400">Total Articles</p>
                  </div>
                  <div className="p-6 rounded-lg border border-pink-500/20 bg-pink-500/5">
                    <p className="text-3xl font-bold text-pink-400 mb-1">
                      {categories.length}
                    </p>
                    <p className="text-sm text-slate-400">Categories</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">
              Ready to Explore Human Psychology?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Start with our featured story or browse by category to discover insights that will transform how you understand yourself and others.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={featuredPost ? `/blog/${featuredPost.slug}` : '#featured'}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition"
              >
                Read Featured Story
              </Link>

              <Link
                href={`/category/${categories[0]?.slug}`}
                className="px-8 py-4 border-2 border-purple-500/30 rounded-lg font-semibold text-purple-300 hover:bg-purple-500/10 transition"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 inline-block">
                Content OS
              </Link>
              <p className="text-slate-400 text-sm">
                AI-powered psychology and self-improvement insights.
              </p>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-bold text-white mb-4">Categories</h4>
              <ul className="space-y-2">
                {categories.slice(0, 5).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className="text-slate-400 hover:text-purple-300 transition text-sm"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold text-white mb-4">Follow</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm flex items-center gap-2">
                    <span>𝕏</span> Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm flex items-center gap-2">
                    <span>f</span> Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-purple-300 transition text-sm flex items-center gap-2">
                    <span>📧</span> Newsletter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
            <p>© 2026 Content OS. All rights reserved.</p>
            <p>Made with 💜 by AI for Humans</p>
          </div>
        </div>
      </footer>
    </div>
  );
}