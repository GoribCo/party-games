import { useState } from 'react';

const KEY = 'party-games:names';
/** The most people any game takes. */
export const MAX_NAMES = 8;
export const NAME_LENGTH = 14;

/** One name for every possible player, '' where nobody typed any. Null when nothing usable was saved. */
export function validNames(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  return Array.from({ length: MAX_NAMES }, (_, i) =>
    typeof value[i] === 'string' ? value[i].slice(0, NAME_LENGTH) : ''
  );
}

function load(): string[] | null {
  try {
    return validNames(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return null;
  }
}

/**
 * The names of the people around this phone, the same in every game: typed in one, they are there in the next.
 * Only until somebody types a name does a game start with the ones it kept itself (`own`).
 */
export function useNames(own: string[]) {
  const [names, setNames] = useState(() => load() ?? validNames(own)!);
  const change = (next: string[]) => {
    setNames(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // storage unavailable: the names last as long as this game
    }
  };
  return [names, change] as const;
}
