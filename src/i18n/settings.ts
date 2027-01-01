'use client';

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { gameName } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';
import { BASE_PATH } from '@/site';
import { localPath, splitPath } from './paths';
import { STRINGS, isLang, type Lang, type StringKey } from './strings';

// The names gorib.tech uses too. Both sites share an origin, so a choice made on one holds on the other.
type Setting = 'theme' | 'fontSize' | 'uiLang' | 'gameSound' | 'vibration';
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
  window.addEventListener('popstate', update); // back to an address in another language
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener('storage', update);
    window.removeEventListener('popstate', update);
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
/** The same for vibration. */
export const vibrationIsOn = () => read('vibration') !== 'off';

const addressNow = () => splitPath(location.pathname.slice(BASE_PATH.length));

/** The language in the address. Without one it is the saved language, and before that the one of the browser. */
const readLang = (): Lang => {
  const { lang } = addressNow();
  if (lang) return lang;
  const saved = read('uiLang');
  return isLang(saved) ? saved : (navigator.languages.map((l) => l.slice(0, 2)).find(isLang) ?? 'en');
};

/** The language a page was built in. */
const BuiltLang = createContext<Lang>('en');
export const AddressLang = BuiltLang.Provider;

/** The visitor's language. Pages without a language in their address are in English and switch as soon as they start. */
export function useLang() {
  const built = useContext(BuiltLang);
  return useSyncExternalStore(subscribe, readLang, () => built);
}

let chosen: Lang | null = null;
/** What the visitor has chosen since the page was loaded. */
export const chosenLang = () => chosen;

/** Saves the language and changes the address to it, without loading the page again: a game goes on. */
export function changeLang(lang: Lang) {
  chosen = lang;
  try {
    localStorage.setItem('uiLang', lang);
  } catch {} // storage is blocked: the address still says it, except for English
  const { search, hash } = location;
  // without the router's own part, or it would not notice the new address
  const ours = Object.entries(window.history.state ?? {}).filter(([key]) => !key.startsWith('__'));
  window.history.replaceState(
    Object.fromEntries(ours),
    '',
    `${BASE_PATH}${localPath(lang, addressNow().path)}${search}${hash}`
  );
  window.dispatchEvent(new Event(CHANGED));
}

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
        name: gameName(info, lang),
        players: info.computer ? t('orComputer', { players: range }) : range,
      };
    };
    return { lang, t, num, game, players };
  }, [lang]);
}
