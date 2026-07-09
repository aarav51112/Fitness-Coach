"use client";

import { useState } from "react";
import { TIERS } from "@/app/lib/tiers";

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function ProgressPanel({
  messageCount,
  currentStreak,
  bestStreak,
  memberSince,
  tierIndex,
  progressFraction,
  remainingToNext,
  justLeveledUp,
}: {
  messageCount: number;
  currentStreak: number;
  bestStreak: number;
  memberSince: string | null;
  tierIndex: number;
  progressFraction: number;
  remainingToNext: number | null;
  justLeveledUp: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const level = tierIndex + 1;
  const tier = TIERS[tierIndex];

  return (
    <aside className="flex shrink-0 flex-col gap-4 border-hairline bg-bg px-5 py-4 md:h-full md:w-80 md:overflow-y-auto md:border-l md:py-6 border-b md:border-b-0">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center justify-between md:pointer-events-none"
      >
        <p className="text-sm font-semibold text-chalk">Progress</p>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-muted transition-transform md:hidden ${expanded ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Level card — always visible, even collapsed on mobile */}
      <div
        className={`rounded-2xl border border-hairline bg-surface p-4 ${justLeveledUp ? "animate-level-flash" : ""}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber/15 text-amber">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l2.6 6.6L21 10l-5 4.4L17.4 21 12 17.3 6.6 21 8 14.4 3 10l6.4-1.4L12 2z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">LEVEL {level}</p>
            <p className="text-base font-semibold text-chalk">{tier.name}</p>
          </div>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
          <div
            className="h-full rounded-full bg-amber transition-[width]"
            style={{ width: `${Math.min(100, Math.max(2, progressFraction * 100))}%` }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span>{messageCount} messages</span>
          <span>{remainingToNext !== null ? `${remainingToNext} to next level` : "Max level"}</span>
        </div>
      </div>

      {/* Stats + Roadmap — collapsed by default on mobile, always shown on desktop */}
      <div className={`flex-col gap-4 ${expanded ? "flex" : "hidden"} md:flex`}>
        <div className="rounded-2xl border border-hairline bg-surface p-4">
          <p className="mb-3 text-sm font-semibold text-chalk">Your Stats</p>
          <dl className="flex flex-col gap-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">Total Messages</dt>
              <dd className="font-medium text-chalk">{messageCount}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Current Streak</dt>
              <dd className="font-medium text-chalk">{currentStreak} days</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Best Streak</dt>
              <dd className="font-medium text-chalk">{bestStreak} days</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Member Since</dt>
              <dd className="font-medium text-chalk">{formatDate(memberSince)}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface p-4">
          <p className="mb-3 text-sm font-semibold text-chalk">Level Roadmap</p>
          <div className="flex flex-col gap-1">
            {TIERS.map((t, i) => {
              const isCurrent = i === tierIndex;
              const range = t.max === Infinity ? `${t.min}+ messages` : `${t.min}-${t.max} messages`;
              return (
                <div
                  key={t.name}
                  className={`flex items-center gap-3 rounded-lg px-2 py-2 ${isCurrent ? "bg-teal/10" : ""}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isCurrent ? "bg-teal/20 text-teal" : "bg-surface-raised text-muted"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2l2.6 6.6L21 10l-5 4.4L17.4 21 12 17.3 6.6 21 8 14.4 3 10l6.4-1.4L12 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isCurrent ? "text-teal" : "text-chalk"}`}>{t.name}</p>
                    <p className="text-xs text-muted">{range}</p>
                  </div>
                  {isCurrent && <span className="text-xs font-medium text-teal">Current</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
