export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl bg-surface px-4 py-3">
        <span className="h-2 w-2 animate-pulse rounded-full bg-teal [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-teal [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-teal" />
      </div>
    </div>
  );
}
