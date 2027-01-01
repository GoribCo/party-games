import { shuffle } from '@/games/shared/logic/shuffle';

/** `turn`: every tile already lies in its place and only has to be turned. `all`: the places have to be found too. */
export type Rule = 'turn' | 'all';

export interface GameConfig {
  rule: Rule;
  names: string[];
}

export const SIZE = 3;
export const PLACES = SIZE * SIZE;
/** Each color has a sign of its own. */
export const COLORS = 4;
export const MAX_PLAYERS = 4;

/** The colors of the sides: top, right, bottom, left. */
export type Tile = readonly number[];

/** One puzzle: the tile on each place, turned as it lies. */
export interface Puzzle {
  tiles: Tile[];
}

export interface Game {
  rule: Rule;
  /** Everybody gets the same puzzle. */
  start: Tile[];
  tiles: Tile[];
  turn: number;
  moves: number;
  /** For each player who is done: the moves, or null after giving up. */
  results: (number | null)[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'turn', names: [''] });
export const turned = (tile: Tile, times = 1): Tile => tile.map((_, i) => tile[(i - times + 8) % 4]);

/** The pairs of places that touch, and which sides meet there. */
export const TOUCHES = Array.from({ length: PLACES }, (_, i) => i).flatMap((i) => [
  ...(i % SIZE < SIZE - 1 ? [{ a: i, sideA: 1, b: i + 1, sideB: 3 }] : []),
  ...(i < PLACES - SIZE ? [{ a: i, sideA: 2, b: i + SIZE, sideB: 0 }] : []),
]);

export const matches = (tiles: readonly Tile[]) =>
  TOUCHES.filter(({ a, sideA, b, sideB }) => tiles[a][sideA] === tiles[b][sideB]);
export const isSolved = (tiles: readonly Tile[]) => matches(tiles).length === TOUCHES.length;

/** Colors a finished square first and then mixes it, so that every puzzle has a solution. */
export function newPuzzle(rule: Rule, random: () => number = Math.random): Tile[] {
  const color = () => Math.floor(random() * COLORS);
  for (;;) {
    const tiles: number[][] = Array.from({ length: PLACES }, () => [0, 0, 0, 0].map(color));
    for (const { a, sideA, b, sideB } of TOUCHES) tiles[b][sideB] = tiles[a][sideA];
    // with fewer than three colors a tile would fit in many ways
    if (tiles.some((tile) => new Set(tile).size < 3)) continue;
    const mixed = (rule === 'all' ? shuffle(tiles, random) : tiles).map((tile) =>
      turned(tile, Math.floor(random() * 4))
    );
    if (matches(mixed).length <= TOUCHES.length / 2) return mixed;
  }
}

export function newGame(rule: Rule, random: () => number = Math.random): Game {
  const start = newPuzzle(rule, random);
  return { rule, start, tiles: start, turn: 0, moves: 0, results: [] };
}

const isDone = (game: Game) => game.results.length > game.turn;
const moved = (game: Game, tiles: Tile[]): Game => {
  const moves = game.moves + 1;
  return { ...game, tiles, moves, results: isSolved(tiles) ? [...game.results, moves] : game.results };
};

/** Turns a tile to the right by a quarter. */
export const turnTile = (game: Game, at: number): Game =>
  isDone(game) ? game : moved(game, game.tiles.with(at, turned(game.tiles[at])));

/** Two tiles change places. */
export const swap = (game: Game, a: number, b: number): Game =>
  isDone(game) || game.rule === 'turn' || a === b
    ? game
    : moved(game, game.tiles.with(a, game.tiles[b]).with(b, game.tiles[a]));

export const giveUp = (game: Game): Game => (isDone(game) ? game : { ...game, results: [...game.results, null] });
export const nextPlayer = (game: Game): Game =>
  isDone(game) ? { ...game, tiles: game.start, turn: game.turn + 1, moves: 0 } : game;

/** Fewest moves wins; nobody when everybody gave up. */
export function winnersOf(results: (number | null)[]): number[] {
  const best = Math.min(...results.map((n) => n ?? Infinity));
  return best === Infinity ? [] : results.flatMap((n, p) => (n === best ? [p] : []));
}
