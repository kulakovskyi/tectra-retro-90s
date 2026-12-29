import { effect, signal, WritableSignal } from '@angular/core';

export function storedSignal<T>(key: string, fallback: T): WritableSignal<T> {
  const storageKey = `retro-90s-en:${key}`;
  let initial = fallback;
  try {
    const saved = localStorage.getItem(storageKey);
    initial = saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    localStorage.removeItem(storageKey);
  }
  const value = signal(initial);
  effect(() => localStorage.setItem(storageKey, JSON.stringify(value())));
  return value;
}
