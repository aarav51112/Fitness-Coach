const SUGGESTIONS = [
  "Create a 30-minute HIIT workout",
  "What should I eat after working out?",
  "How do I stay motivated to exercise?",
  "Design a beginner strength routine",
];

export function EmptyState({ onSelect }: { onSelect: (message: string) => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/15 text-teal">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>

      <div className="text-center">
        <p className="text-lg font-semibold text-chalk">Ready to crush your goals?</p>
        <p className="mt-1.5 max-w-sm text-sm text-muted">
          Start a conversation with your AI fitness coach. Ask about workouts, nutrition, or motivation.
        </p>
      </div>

      <div className="w-full max-w-md">
        <p className="mb-2 text-center text-xs font-medium tracking-wide text-muted">TRY ASKING</p>
        <div className="flex flex-col gap-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onSelect(suggestion)}
              className="rounded-xl border border-hairline bg-surface px-4 py-3 text-left text-sm text-chalk transition-colors hover:border-teal/40 hover:bg-surface-raised"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
