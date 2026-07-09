"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "fc_session_id";
let cached: string | null = null;

function subscribe() {
  return () => {};
}

function getSnapshot(): string {
  if (cached) return cached;
  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) {
    cached = existing;
    return cached;
  }
  const created = crypto.randomUUID();
  window.localStorage.setItem(STORAGE_KEY, created);
  cached = created;
  return cached;
}

function getServerSnapshot(): string | null {
  return null;
}

export function useSession(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
