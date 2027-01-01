import type { DiceFace } from '@/games/shared/dice/rollDice';

/** `one`: one die decides. `two`: two dice, and the player takes one of them. */
export type Rule = 'one' | 'two';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** Threads from the middle to the edge, and rings between them. Each ring has as many pieces as there are threads. */
export const THREADS = 8;
export const RINGS = 5;
export const PIECES = THREADS * RINGS;
/** With four, the last one would win clearly less often. */
export const MAX_PLAYERS = 3;
export const SPIDER = -1;
const BEGUN = 5;

export interface Game {
  rule: Rule;
  players: number;
  /** Who drew each piece, from the outer ring to the middle; `SPIDER` for the pieces that are there at the start. */
  drawn: number[];
  turn: number;
  /** Two dice, while the player still has to choose. */
  dice: DiceFace[] | null;
  last: { player: number; pieces: number; ring: number | null } | null;
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'two', names: ['', ''] });
/** The spider has begun the first ring with up to this many pieces less one. Otherwise the first player could never close it, and would win less often. */
export const newGame = (rule: Rule, players: number, first = 0, random: () => number = Math.random): Game => ({
  rule,
  players,
  drawn: Array(Math.floor(random() * BEGUN)).fill(SPIDER),
  turn: first,
  dice: null,
  last: null,
  winners: [],
});

/** Whoever draws the last piece of a ring catches its fly. */
export const flyOf = (game: Game, ring: number): number | null => game.drawn[(ring + 1) * THREADS - 1] ?? null;
export const fliesOf = (game: Game, player: number) =>
  Array.from({ length: RINGS }, (_, ring) => flyOf(game, ring)).filter((p) => p === player).length;

export function rolled(game: Game, dice: DiceFace[]): Game {
  if (game.dice || game.winners.length > 0) return game;
  return game.rule === 'one' || dice[0] === dice[1] ? draw({ ...game, dice }, dice[0]) : { ...game, dice };
}

/** Draws that many pieces, or as many as are left. */
export function draw(game: Game, value: DiceFace): Game {
  if (!game.dice?.includes(value)) return game;
  const pieces = Math.min(value, PIECES - game.drawn.length);
  const before = Math.floor(game.drawn.length / THREADS);
  const drawn = [...game.drawn, ...Array<number>(pieces).fill(game.turn)];
  const after = Math.floor(drawn.length / THREADS);
  const next: Game = {
    ...game,
    drawn,
    dice: null,
    last: { player: game.turn, pieces, ring: after > before ? before : null },
    turn: (game.turn + 1) % game.players,
  };
  if (drawn.length < PIECES) return next;
  const flies = Array.from({ length: game.players }, (_, p) => fliesOf(next, p));
  return { ...next, winners: flies.flatMap((n, p) => (n === Math.max(...flies) ? [p] : [])) };
}
