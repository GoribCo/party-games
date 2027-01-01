import { scatter, type Spot } from './map';

/** One after the other: who finds the most numbers before the time is over? */
export interface Clock {
  phase: 'ready' | 'hunt' | 'over';
  turn: number;
  /** Players who have had their turn. */
  played: number;
  map: Spot[];
  found: number[];
  target: number;
  scores: number[];
}

const NUMBERS = 40;

const nextTarget = (found: number[], random: () => number) => {
  const left = Array.from({ length: NUMBERS }, (_, i) => i + 1).filter((n) => !found.includes(n));
  return left[Math.floor(random() * left.length)];
};

/** Every player gets a map of their own, so that watching the others does not help. */
const freshTurn = (random: () => number) => ({
  phase: 'ready' as const,
  map: scatter(NUMBERS, random),
  found: [],
  target: nextTarget([], random),
});

export function newClock(players: number, first = 0, random: () => number = Math.random): Clock {
  return { ...freshTurn(random), turn: first, played: 0, scores: Array(players).fill(0) };
}

export const startHunt = (game: Clock): Clock => (game.phase === 'ready' ? { ...game, phase: 'hunt' } : game);

/** Right: a point and the next number. Wrong: nothing changes, and the clock takes some seconds away. */
export function find(game: Clock, n: number, random: () => number = Math.random): Clock {
  if (game.phase !== 'hunt' || n !== game.target) return game;
  const all = [...game.found, n];
  const fresh = all.length === NUMBERS;
  const found = fresh ? [] : all;
  return {
    ...game,
    map: fresh ? scatter(NUMBERS, random) : game.map,
    found,
    target: nextTarget(found, random),
    scores: game.scores.with(game.turn, game.scores[game.turn] + 1),
  };
}

/** The time is over: the next player, or the end. */
export function timeUp(game: Clock, random: () => number = Math.random): Clock {
  if (game.phase !== 'hunt') return game;
  const played = game.played + 1;
  if (played === game.scores.length) return { ...game, played, phase: 'over' };
  return { ...game, ...freshTurn(random), played, turn: (game.turn + 1) % game.scores.length };
}
