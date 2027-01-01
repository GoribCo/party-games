import { useMemo, useSyncExternalStore } from 'react';
import { findGame, type GameSlug } from './catalogue';

// Two lists of games that only this browser knows: the favorites and the ones played last, the newest first.
const FAVORITES = 'party-games:favorites';
const PLAYED = 'party-games:played';
const CHANGED = 'my-games-changed';
const MOST_PLAYED = 6;

/** The saved list without anything that is not a game, such as one that has since been removed. */
export function validSlugs(saved: string | null): GameSlug[] {
  try {
    const value: unknown = JSON.parse(saved ?? '[]');
    if (!Array.isArray(value)) return [];
    return [...new Set(value.flatMap((slug) => (typeof slug === 'string' && findGame(slug)?.slug) || []))];
  } catch {
    return [];
  }
}

/** Adds a favorite at the front, or takes it away. */
export const toggled = (slugs: readonly GameSlug[], slug: GameSlug) =>
  slugs.includes(slug) ? slugs.filter((s) => s !== slug) : [slug, ...slugs];

/** Brings a game to the front; the oldest one falls off. */
export const playedNow = (slugs: readonly GameSlug[], slug: GameSlug) =>
  [slug, ...slugs.filter((s) => s !== slug)].slice(0, MOST_PLAYED);

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, slugs: readonly GameSlug[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(slugs));
  } catch {} // storage is blocked: nothing to save to
  window.dispatchEvent(new Event(CHANGED));
};

const subscribe = (update: () => void) => {
  window.addEventListener(CHANGED, update);
  window.addEventListener('storage', update); // changed in another tab
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener('storage', update);
  };
};

function useSlugs(key: string) {
  const saved = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
  return useMemo(() => validSlugs(saved), [saved]);
}

export const useFavorites = () => useSlugs(FAVORITES);
export const useLastPlayed = () => useSlugs(PLAYED);
export const toggleFavorite = (slug: GameSlug) => write(FAVORITES, toggled(validSlugs(read(FAVORITES)), slug));
export const rememberPlayed = (slug: GameSlug) => write(PLAYED, playedNow(validSlugs(read(PLAYED)), slug));
