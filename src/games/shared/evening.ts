import { useMemo, useSyncExternalStore } from 'react';

// How often everybody has won this evening, in all games together.
const KEY = 'party-games:evening';
const CHANGED = 'evening-changed';
/** After so long without a game a new evening starts. */
const EVENING_MS = 12 * 60 * 60 * 1000;

export interface Score {
  /** '' for somebody who typed no name. */
  name: string;
  /** The place at the table, which tells people without a name apart. */
  seat: number;
  wins: number;
}
interface Evening {
  /** When the last game ended. */
  at: number;
  scores: Score[];
}

const isScore = (s: Score | null) =>
  typeof s?.name === 'string' && Number.isInteger(s.seat) && Number.isInteger(s.wins);

/** The scores of this evening, most wins first. */
export function readEvening(saved: string | null, now: number): Score[] {
  try {
    const evening = JSON.parse(saved ?? 'null') as Evening | null;
    if (!evening || !(now - evening.at < EVENING_MS) || !Array.isArray(evening.scores)) return [];
    return evening.scores.filter(isScore).sort((a, b) => b.wins - a.wins);
  } catch {
    return [];
  }
}

const same = (a: Score, b: Score) =>
  a.name || b.name ? a.name.toLocaleLowerCase() === b.name.toLocaleLowerCase() : a.seat === b.seat;

/**
 * Adds one game. The computer is null among the players. Nothing changes when somebody played without other people, or
 * when everybody won together.
 */
export function withGame(
  scores: readonly Score[],
  players: readonly (string | null)[],
  winners: readonly number[]
): Score[] | null {
  const people = players.flatMap((name, seat): Score[] =>
    name === null ? [] : [{ name: name.trim(), seat, wins: winners.includes(seat) ? 1 : 0 }]
  );
  if (people.length < 2 || winners.length === 0 || winners.length >= players.length) return null;
  const next = [...scores];
  for (const person of people) {
    const i = next.findIndex((score) => same(score, person));
    if (i < 0) next.push(person);
    else next[i] = { ...next[i], wins: next[i].wins + person.wins };
  }
  return next;
}

const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const write = (scores: Score[]) => {
  try {
    if (scores.length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), scores } satisfies Evening));
  } catch {} // storage is blocked: no score
  window.dispatchEvent(new Event(CHANGED));
};

export function countGame(players: readonly (string | null)[], winners: readonly number[]) {
  const next = withGame(readEvening(read(), Date.now()), players, winners);
  if (next) write(next);
}
export const clearEvening = () => write([]);

const subscribe = (update: () => void) => {
  window.addEventListener(CHANGED, update);
  window.addEventListener('storage', update); // a game ended in another tab
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener('storage', update);
  };
};

/** Null once the evening is over. */
const readFresh = () => {
  const saved = read();
  return readEvening(saved, Date.now()).length > 0 ? saved : null;
};

export function useEvening() {
  const saved = useSyncExternalStore(subscribe, readFresh, () => null);
  return useMemo(() => readEvening(saved, 0), [saved]); // how old it is has been looked at already
}
