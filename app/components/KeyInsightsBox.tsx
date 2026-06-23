interface KeyInsightsBoxProps {
  insights: string[];
}

export default function KeyInsightsBox({ insights }: KeyInsightsBoxProps) {
  if (!insights || insights.length === 0) {
    return null;
  }

  return (
    <aside className="mb-8 p-6 rounded-lg border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/10 sticky top-20">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">💡</span> Key Insights
      </h3>

      <ul className="space-y-3">
        {insights.map((insight, idx) => (
          <li key={idx} className="flex gap-3">
            <span className="text-purple-400 font-bold flex-shrink-0">•</span>
            <span className="text-slate-300 text-sm leading-relaxed">{insight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-6 border-t border-purple-500/20">
        <p className="text-xs text-slate-400">
          🎓 <strong>Pro Tip:</strong> Save these insights for future reference.
        </p>
      </div>
    </aside>
  );
}
