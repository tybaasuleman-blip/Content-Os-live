'use client';

import { useState } from 'react';

interface SubscribeFormProps {
  category?: string;
  title?: string;
}

export default function SubscribeForm({ category, title }: SubscribeFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // TODO: Integrate with email service (Mailgun, SendGrid, etc.)
      console.log('Subscribe:', { email, category });

      await new Promise((resolve) => setTimeout(resolve, 500));

      setSuccess(true);
      setEmail('');

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/10 p-8 md:p-12">
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <h3 className="text-3xl font-serif font-bold text-white mb-2">
          {title || 'Get Daily Psychology Insights'}
        </h3>

        <p className="text-slate-300 mb-6">
          Join thousands of readers getting premium content delivered to their inbox every week.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-slate-900/80 border border-purple-500/30 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 disabled:opacity-50 transition"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 transition whitespace-nowrap"
            >
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>

          {success && (
            <p className="text-green-400 text-sm animate-fadeIn">
              ✓ Thank you! Check your email to confirm.
            </p>
          )}

          {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>

        <p className="text-xs text-slate-500 mt-4">
          We respect your privacy. Unsubscribe at any time. No spam, ever.
        </p>
      </div>
    </div>
  );
}
