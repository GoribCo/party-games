'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { GameInfo } from '@/games/types';
import { STRINGS, isLang, type Lang, type StringKey } from './strings';

// The names gorib.tech uses too. Both sites share an origin, so a choice made on one holds on the other.
type Setting = 'theme' | 'fontSize' | 'uiLang' | 'gameSound';
const CHANGED = 'settings-changed';

const read = (key: Setting) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const subscribe = (update: () => void) => {
  window.addEventListener(CHANGED, update);
  window.addEventListener('storage', update); // changed in another tab
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener('storage', update);
  };
};

/** A saved choice, or null for the default. */
export function useSetting(key: Setting) {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
  const save = useCallback(
    (next: string | null) => {
      try {
        if (next === null) localStorage.removeItem(key);
        else localStorage.setItem(key, next);
      } catch {} // storage is blocked: nothing to save to
      window.dispatchEvent(new Event(CHANGED));
    },
    [key]
  );
  return [value, save] as const;
}

/** Sound is on until somebody turns it off, for all games at once. */
export const soundIsOn = () => read('gameSound') !== 'off';

const readLang = (): Lang => {
  const saved = read('uiLang');
  return isLang(saved) ? saved : (navigator.languages.map((l) => l.slice(0, 2)).find(isLang) ?? 'en');
};

/** The visitor's language. The static pages are in English and switch as soon as they start. */
export const useLang = () => useSyncExternalStore(subscribe, readLang, () => 'en' as const);

export function useText() {
  const lang = useLang();
  return useMemo(() => {
    const num = (n: number) => n.toLocaleString(lang);
    const t = (key: StringKey, vars: Record<string, string | number> = {}) =>
      STRINGS[lang][key].replace(/\{(\w+)\}/g, (_, name: string) =>
        typeof vars[name] === 'number' ? num(vars[name]) : vars[name]
      );

    const players = (min: number, max: number) =>
      max === 1 ? t('onePlayer') : min === max ? t('exactPlayers', { n: max }) : t('players', { min, max });

    /** A game's own texts, in English where a translation is missing. */
    const game = (info: GameInfo) => {
      const range = players(info.players.min, info.players.max);
      const texts = info.text[lang] ?? info.text.en;
      return {
        ...texts,
        name: texts.name ?? (lang === 'bn' ? info.bangla : info.name),
        players: info.computer ? t('orComputer', { players: range }) : range,
      };
    };
    return { lang, t, num, game, players };
  }, [lang]);
}
