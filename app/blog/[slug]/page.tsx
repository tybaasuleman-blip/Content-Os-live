import Link from "next/link";
import { supabase } from "../../../lib/supabase"

export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold text-red-400 mb-4">Post Not Found</h1>
          <p className="text-slate-300 mb-6">{error?.message || "This article doesn't exist."}</p>
          <Link href="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-pink-400 font-semibold">
            ← Back to posts
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-purple-500/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link href="/" className="text-purple-400 hover:text-purple-300 transition font-medium">
            ← Back to posts
          </Link>
        </div>
      </nav>

      {/* Article Header */}
      <header className="border-b border-purple-500/10 bg-gradient-to-b from-slate-900 to-slate-950/50">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex gap-4 items-center">
            <span className="inline-block text-xs font-semibold bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-200 px-4 py-2 rounded-full border border-purple-500/30">
              {post.category}
            </span>
            <span className="text-slate-400">
              {new Date(post.created_at).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="max-w-2xl mx-auto px-6 py-16">
        <div
          className="prose prose-invert max-w-none 
            prose-headings:font-bold 
            prose-h1:text-4xl prose-h1:text-white prose-h1:mb-6
            prose-h2:text-3xl prose-h2:text-white prose-h2:mt-8 prose-h2:mb-4
            prose-h3:text-2xl prose-h3:text-slate-100 prose-h3:mt-6 prose-h3:mb-3
            prose-p:text-slate-300 prose-p:text-lg prose-p:leading-relaxed
            prose-strong:text-purple-300 prose-strong:font-semibold
            prose-a:text-purple-400 prose-a:hover:text-pink-400
            prose-li:text-slate-300
            prose-code:text-purple-300 prose-code:bg-slate-900/50 prose-code:px-2 prose-code:py-1 prose-code:rounded
            prose-pre:bg-slate-900/50 prose-pre:border prose-pre:border-purple-500/20 prose-pre:rounded-lg
            prose-blockquote:border-l-4 prose-blockquote:border-purple-500 prose-blockquote:text-slate-300"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {/* Related Articles / CTA */}
      <section className="max-w-2xl mx-auto px-6 py-16 border-t border-purple-500/10">
        <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Enjoyed this article?</h3>
          <p className="text-slate-300 mb-6">Subscribe for more psychological insights delivered to your inbox.</p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email..." 
              className="flex-1 px-4 py-3 bg-slate-900/50 border border-purple-500/30 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/10 bg-slate-950 mt-20">
        <div className="max-w-2xl mx-auto px-6 py-12 text-center">
          <Link href="/" className="text-purple-400 hover:text-pink-400 transition font-semibold mb-4 inline-block">
            ← Back to all posts
          </Link>
          <p className="text-slate-400 mb-2">Content OS © 2026</p>
          <p className="text-slate-500 text-sm">Autonomous AI Publishing System</p>
        </div>
      </footer>
    </div>
  )
}