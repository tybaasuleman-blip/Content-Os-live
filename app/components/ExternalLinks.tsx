import { ExternalLink } from '@/types';

interface ExternalLinksProps {
  links: ExternalLink[];
}

export default function ExternalLinks({ links }: ExternalLinksProps) {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <section className="py-12 border-t border-slate-800">
      <h3 className="text-2xl font-serif font-bold text-white mb-6">Sources & Further Reading</h3>

      <div className="space-y-4">
        {links.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 p-4 rounded-lg border border-slate-700 bg-slate-900/30 hover:border-purple-500/50 hover:bg-slate-900/50 transition"
          >
            {/* Authority Indicator */}
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <span className="text-lg">🔗</span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white group-hover:text-purple-300 transition truncate">
                {link.title}
              </h4>
              <p className="text-sm text-slate-400 truncate">{link.url}</p>

              {link.authority_score && (
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-xs text-slate-500">Authority:</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          i < Math.ceil(link.authority_score! / 20)
                            ? 'bg-purple-400'
                            : 'bg-slate-700'
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Arrow */}
            <svg className="flex-shrink-0 w-5 h-5 text-slate-600 group-hover:text-purple-400 transition transform group-hover:translate-x-1">
              <path
                fill="currentColor"
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
              />
            </svg>
          </a>
        ))}
      </div>
    </section>
  );
}
