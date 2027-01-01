import { useMemo, useSyncExternalStore } from 'react';

// The games finished in this browser in the last three days: today, yesterday and the day before.
const KEY = 'party-games:scores';
/** What was here before, with the wins of one evening only. */
const OLD_KEY = 'party-games:evening';
const CHANGED = 'scores-changed';
const DAYS = 3;
/** More than anybody plays in three days; keeps the list small. */
const MOST = 500;

export interface Finished {
  /** When the game ended. */
  at: number;
  slug: string;
  /** Names by seat: '' for somebody who typed none, null for the computer. */
  players: (string | null)[];
  /** Seats. Empty for a draw. */
  winners: number[];
}
export interface Total {
  /** '' for somebody without a name, who is known by the seat. */
  name: string;
  seat: number;
  won: number;
  played: number;
}

/** When the day began that is so many days before `now`. */
export function dayStart(now: number, daysAgo = 0) {
  const day = new Date(now);
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() - daysAgo).getTime();
}

const isFinished = (g: Finished | null) =>
  typeof g?.at === 'number' &&
  typeof g.slug === 'string' &&
  Array.isArray(g.players) &&
  g.players.every((name) => name === null || typeof name === 'string') &&
  Array.isArray(g.winners) &&
  g.winners.every(Number.isInteger);

/** The games of the last three days, the newest first. */
export function readScores(saved: string | null, now: number): Finished[] {
  try {
    const games = JSON.parse(saved ?? '[]') as Finished[];
    return Array.isArray(games) ? games.filter((g) => isFinished(g) && g.at >= dayStart(now, DAYS - 1)) : [];
  } catch {
    return [];
  }
}

/** Nobody is better than the others: a draw, or a game played together. */
export const noWinner = ({ players, winners }: Finished) => winners.length === 0 || winners.length >= players.length;

/**
 * How often everybody has won, most wins first. The same name is the same person, whatever the capitals and the seat. Games
 * of one person do not count, or playing alone would be the way to the top.
 */
export function totals(games: readonly Finished[]): Total[] {
  const all = new Map<string | number, Total>();
  for (const game of games) {
    if (game.players.filter((name) => name !== null).length < 2) continue;
    game.players.forEach((typed, seat) => {
      if (typed === null) return;
      const name = typed.trim();
      const key = name ? name.toLocaleLowerCase() : seat;
      const total = all.get(key) ?? { name, seat, won: 0, played: 0 };
      const won = !noWinner(game) && game.winners.includes(seat) ? 1 : 0;
      all.set(key, { ...total, won: total.won + won, played: total.played + 1 });
    });
  }
  return [...all.values()].sort((a, b) => b.won - a.won || a.played - b.played);
}

const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const write = (games: Finished[]) => {
  try {
    if (games.length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(games.slice(0, MOST)));
    localStorage.removeItem(OLD_KEY);
  } catch {} // storage is blocked: no score
  window.dispatchEvent(new Event(CHANGED));
};

export function rememberGame(slug: string, players: (string | null)[], winners: readonly number[]) {
  const now = Date.now();
  write([{ at: now, slug, players, winners: [...winners] }, ...readScores(read(), now)]);
}
export const clearScores = () => write([]);

const subscribe = (update: () => void) => {
  window.addEventListener(CHANGED, update);
  window.addEventListener('storage', update); // a game ended in another tab
  document.addEventListener('visibilitychange', update); // perhaps it is tomorrow
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener('storage', update);
    document.removeEventListener('visibilitychange', update);
  };
};

/** Null until the page has started, because only the browser knows the scores. */
export function useScores() {
  const today = useSyncExternalStore(
    subscribe,
    () => dayStart(Date.now()),
    () => null
  );
  const saved = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => (today === null ? null : { today, games: readScores(saved, today) }), [saved, today]);
}
