'use client';

import { useEffect, useState } from 'react';
import { TableOfContentsItem } from '@/types';

interface TableOfContentsProps {
  items: TableOfContentsItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const headings = document.querySelectorAll('h2, h3');
      const scrollPosition = window.scrollY + 100;

      headings.forEach((heading) => {
        const { top } = heading.getBoundingClientRect();
        if (top <= 100) {
          setActiveId(heading.id || '');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mb-8 p-6 rounded-lg border border-slate-700 bg-slate-900/30 backdrop-blur">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm uppercase tracking-wider">Table of Contents</h3>
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="text-slate-400 hover:text-slate-300 transition"
          title="Toggle"
        >
          {isVisible ? '−' : '+'}
        </button>
      </div>

      {isVisible && (
        <nav className="space-y-2 text-sm">
          {items.map((item) => (
            <div key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(item.id);
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`block px-3 py-1.5 rounded transition ${
                  activeId === item.id
                    ? 'text-purple-400 bg-purple-500/10 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                }`}
              >
                {item.title}
              </a>

              {item.children && item.children.length > 0 && (
                <div className="ml-4 space-y-1">
                  {item.children.map((child) => (
                    <a
                      key={child.id}
                      href={`#${child.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(child.id);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`block px-3 py-1 rounded text-xs transition ${
                        activeId === child.id
                          ? 'text-purple-300 bg-purple-500/10 font-semibold'
                          : 'text-slate-500 hover:text-slate-400 hover:bg-slate-800/20'
                      }`}
                    >
                      {child.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
