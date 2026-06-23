'use client';

import { useState } from 'react';

interface ShareButtonsProps {
  title: string;
  url: string;
  hashtags?: string[];
}

export default function ShareButtons({ title, url, hashtags }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareOnTwitter = () => {
    const text = `${title}\n\n${hashtags?.join(' ') || ''}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      '_blank'
    );
  };

  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank'
    );
  };

  const shareViaEmail = () => {
    window.open(
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
      '_blank'
    );
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-4 py-6 border-y border-slate-800">
      <span className="text-sm font-semibold text-slate-300">Share:</span>

      <button
        onClick={shareOnTwitter}
        className="p-2 rounded-lg bg-slate-900/50 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 transition"
        title="Share on Twitter"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7a10.6 10.6 0 01-9.7 5.5c-4.5 0-8.5-2-10-6" />
        </svg>
      </button>

      <button
        onClick={shareOnLinkedIn}
        className="p-2 rounded-lg bg-slate-900/50 hover:bg-blue-700/20 text-blue-500 hover:text-blue-400 transition"
        title="Share on LinkedIn"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </button>

      <button
        onClick={shareViaEmail}
        className="p-2 rounded-lg bg-slate-900/50 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 transition"
        title="Share via Email"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </button>

      <button
        onClick={copyToClipboard}
        className="p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
        title="Copy link"
      >
        {copied ? (
          <span className="text-xs font-semibold">✓ Copied</span>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
