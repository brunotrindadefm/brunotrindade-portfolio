'use client';

import { useSyncExternalStore } from 'react';
import type { Locale, Theme } from '@/content/portfolio';

export const THEME_STORAGE_KEY = 'bt_portfolio_theme';
export const LANG_STORAGE_KEY = 'bt_portfolio_lang';

const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const nextTheme: Theme = event.newValue === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      notifyListeners();
    } else if (event.key === LANG_STORAGE_KEY) {
      const nextLang: Locale = event.newValue === 'en' ? 'en' : 'pt';
      document.documentElement.setAttribute('data-lang', nextLang);
      document.documentElement.setAttribute(
        'lang',
        nextLang === 'en' ? 'en' : 'pt-BR',
      );
      notifyListeners();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark';
}

function getLangSnapshot(): Locale {
  if (typeof document === 'undefined') return 'pt';
  return document.documentElement.getAttribute('data-lang') === 'en'
    ? 'en'
    : 'pt';
}

const getServerThemeSnapshot = (): Theme => 'dark';
const getServerLangSnapshot = (): Locale => 'pt';

export function useThemePreference(): Theme {
  return useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
}

export function useLangPreference(): Locale {
  return useSyncExternalStore(
    subscribe,
    getLangSnapshot,
    getServerLangSnapshot,
  );
}

export function setThemePreference(next: Theme): void {
  const resolved: Theme = next === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', resolved);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  notifyListeners();
}

export function setLangPreference(next: Locale): void {
  const resolved: Locale = next === 'en' ? 'en' : 'pt';
  document.documentElement.setAttribute('data-lang', resolved);
  document.documentElement.setAttribute(
    'lang',
    resolved === 'en' ? 'en' : 'pt-BR',
  );
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, resolved);
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', resolved);
      window.history.replaceState(null, '', url.toString());
    }
  } catch {
    // Ignore storage or history access errors in restricted browsing contexts.
  }
  notifyListeners();
}
