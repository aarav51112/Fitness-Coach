export function Header({ tierIndex }: { tierIndex: number }) {
  const level = tierIndex + 1;

  return (
    <header className="flex items-center justify-between border-b border-hairline px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/15 text-teal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6.5 6.5 17.5 17.5M6.5 17.5 17.5 6.5" opacity="0" />
            <path d="M4 14 10 8l3 3 6-6" />
            <path d="M17 5h4v4" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight text-chalk">FitCoach AI</p>
          <p className="text-xs leading-tight text-muted">Your personal fitness coach</p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-surface px-3 py-1.5">
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber text-[10px] font-bold text-bg">
          {level}
        </div>
        <span className="text-xs font-medium text-muted">Lv.{level}</span>
      </div>
    </header>
  );
}
