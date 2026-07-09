"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { getTierIndex, getProgressFraction, getRemainingToNext, TIERS } from "./tiers";

const COUNT_KEY = "fc_message_count";
const STREAK_KEY = "fc_current_streak";
const BEST_STREAK_KEY = "fc_best_streak";
const LAST_ACTIVE_KEY = "fc_last_active_date";
const MEMBER_SINCE_KEY = "fc_member_since";

type State = {
  messageCount: number;
  currentStreak: number;
  bestStreak: number;
  memberSince: string | null;
};

let cached: State | null = null;
const listeners = new Set<() => void>();

function todayString(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function readState(): State {
  if (cached) return cached;
  const messageCount = parseInt(window.localStorage.getItem(COUNT_KEY) ?? "0", 10) || 0;
  const currentStreak = parseInt(window.localStorage.getItem(STREAK_KEY) ?? "0", 10) || 0;
  const bestStreak = parseInt(window.localStorage.getItem(BEST_STREAK_KEY) ?? "0", 10) || 0;
  let memberSince = window.localStorage.getItem(MEMBER_SINCE_KEY);
  if (!memberSince) {
    memberSince = todayString();
    window.localStorage.setItem(MEMBER_SINCE_KEY, memberSince);
  }
  cached = { messageCount, currentStreak, bestStreak, memberSince };
  return cached;
}

function writeState(next: State) {
  cached = next;
  window.localStorage.setItem(COUNT_KEY, String(next.messageCount));
  window.localStorage.setItem(STREAK_KEY, String(next.currentStreak));
  window.localStorage.setItem(BEST_STREAK_KEY, String(next.bestStreak));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const SERVER_SNAPSHOT: State = { messageCount: 0, currentStreak: 0, bestStreak: 0, memberSince: null };

function getServerSnapshot(): State {
  return SERVER_SNAPSHOT;
}

export type Progress = {
  messageCount: number;
  currentStreak: number;
  bestStreak: number;
  memberSince: string | null;
  tierIndex: number;
  progressFraction: number;
  remainingToNext: number | null;
  justLeveledUp: boolean;
  increment: () => void;
};

export function useProgress(): Progress {
  const state = useSyncExternalStore(subscribe, readState, getServerSnapshot);
  const [justLeveledUp, setJustLeveledUp] = useState(false);

  const increment = useCallback(() => {
    const prev = readState();
    const nextCount = prev.messageCount + 1;

    const today = todayString();
    const yesterday = yesterdayString();
    const lastActive = window.localStorage.getItem(LAST_ACTIVE_KEY);
    let nextStreak = prev.currentStreak;
    if (lastActive !== today) {
      nextStreak = lastActive === yesterday ? prev.currentStreak + 1 : 1;
      window.localStorage.setItem(LAST_ACTIVE_KEY, today);
    }
    const nextBest = Math.max(prev.bestStreak, nextStreak);

    const prevTier = getTierIndex(prev.messageCount);
    const nextTier = getTierIndex(nextCount);
    if (nextTier > prevTier) {
      setJustLeveledUp(true);
      window.setTimeout(() => setJustLeveledUp(false), 700);
    }

    writeState({
      messageCount: nextCount,
      currentStreak: nextStreak,
      bestStreak: nextBest,
      memberSince: prev.memberSince,
    });
  }, []);

  return {
    messageCount: state.messageCount,
    currentStreak: state.currentStreak,
    bestStreak: state.bestStreak,
    memberSince: state.memberSince,
    tierIndex: getTierIndex(state.messageCount),
    progressFraction: getProgressFraction(state.messageCount),
    remainingToNext: getRemainingToNext(state.messageCount),
    justLeveledUp,
    increment,
  };
}

export { TIERS };
