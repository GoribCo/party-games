import { shuffle } from '@/games/shared/logic/shuffle';

export type Pair = readonly [number, number];

export interface GameConfig {
  /** How many butterflies. */
  size: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  players: number;
  /** The numbers on the wings, the smaller one first. */
  pairs: Pair[];
  /** Who has caught each butterfly. */
  owners: (number | null)[];
  /** The dice, while the player has a butterfly to catch. */
  dice: Pair | null;
  first: number;
  /** Turns that are over. */
  played: number;
  turn: number;
  last: { player: number; dice: Pair; butterfly: number | null } | null;
}

export const SIZES = [9, 15] as const;
export const MAX_PLAYERS = 4;

export const defaultConfig = (): GameConfig => ({ size: 9, names: ['', ''] });

/** All pairs of two different numbers. */
const ALL: Pair[] = [1, 2, 3, 4, 5].flatMap((a) => Array.from({ length: 6 - a }, (_, i) => [a, a + 1 + i] as const));
/** Nine of them, every number three times: neighbours in a circle of six, and opposite ones. */
const NINE = ALL.filter(([a, b]) => [1, 3, 5].includes(b - a));

export function newGame(size: number, players: number, first = 0, random: () => number = Math.random): Game {
  const pairs = shuffle(size === ALL.length ? ALL : NINE, random);
  return {
    players,
    pairs,
    owners: Array(pairs.length).fill(null),
    dice: null,
    first,
    played: 0,
    turn: first,
    last: null,
  };
}

export const isOver = (game: Game) => game.owners.every((owner) => owner !== null);
export const caughtBy = (game: Game, player: number) => game.owners.filter((owner) => owner === player).length;

/** What these dice can catch: the butterfly with both numbers, or with two equal dice any one. */
export function catchable(game: Game, [a, b]: Pair): number[] {
  return game.pairs.flatMap(([low, high], i) =>
    game.owners[i] === null && (a === b || (low === Math.min(a, b) && high === Math.max(a, b))) ? [i] : []
  );
}

/**
 * There and back: 1, 2, 3, then 3, 2, 1, and so on. Early rolls catch more, because more butterflies are still free,
 * and this way nobody always comes first.
 */
function next(game: Game): Pick<Game, 'played' | 'turn'> {
  const { players, first } = game;
  const played = game.played + 1;
  const place = played % players;
  const back = Math.floor(played / players) % 2 === 1;
  return { played, turn: (first + (back ? players - 1 - place : place)) % players };
}

/** When the butterfly has already been caught, the turn is over. */
export function rolled(game: Game, dice: Pair): Game {
  if (game.dice !== null || isOver(game)) return game;
  if (catchable(game, dice).length > 0) return { ...game, dice };
  return { ...game, ...next(game), last: { player: game.turn, dice, butterfly: null } };
}

export function take(game: Game, butterfly: number): Game {
  if (game.dice === null || !catchable(game, game.dice).includes(butterfly)) return game;
  return {
    ...game,
    owners: game.owners.with(butterfly, game.turn),
    dice: null,
    ...next(game),
    last: { player: game.turn, dice: game.dice, butterfly },
  };
}

/** Everybody with the most butterflies; empty while the game goes on. */
export function winnersOf(game: Game): number[] {
  if (!isOver(game)) return [];
  const caught = Array.from({ length: game.players }, (_, p) => caughtBy(game, p));
  return caught.flatMap((n, p) => (n === Math.max(...caught) ? [p] : []));
}
