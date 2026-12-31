import { shuffle } from '../../shared/shuffle';

export interface GameConfig {
  /** Numbers in a row. */
  size: number;
  /** One or two; empty for a player without a name of their own. */
  names: string[];
}

export const SIZES = [3, 4] as const;
export const MAX_PLAYERS = 2;

export const defaultConfig = (): GameConfig => ({ size: 3, names: [''] });

/** The numbers row by row; 0 is the gap. */
export type Tiles = number[];

export interface Game {
  size: number;
  /** Both puzzles need equally many moves: the second one is the first one mirrored along its diagonal. */
  puzzles: Tiles[];
  tiles: Tiles;
  turn: number;
  moves: number;
  /** For each player who is done: how many moves; null for giving up. */
  results: (number | null)[];
}

export const solved = (tiles: Tiles) => tiles.every((n, i) => n === (i + 1) % tiles.length);

/** Every row and column swapped, and the numbers renamed the same way: just as hard, but it looks different. */
export function mirrored(tiles: Tiles, size: number): Tiles {
  const flip = (i: number) => (i % size) * size + Math.floor(i / size);
  return tiles.map((_, i) => tiles[flip(i)]).map((n) => (n === 0 ? 0 : flip(n - 1) + 1));
}

/** Half of all orders can never be solved: with the gap in the last corner, an even number of swaps leads to the solution. */
export function canBeSolved(tiles: Tiles, size: number): boolean {
  const numbers = tiles.filter((n) => n > 0);
  const swaps = numbers.reduce((sum, n, i) => sum + numbers.slice(i + 1).filter((m) => m < n).length, 0);
  const gapRow = Math.floor(tiles.indexOf(0) / size);
  return (swaps + (size % 2 === 0 ? size - 1 - gapRow : 0)) % 2 === 0;
}

/** Few numbers may be right already, or it would be too easy. */
export function newPuzzle(size: number, random: () => number = Math.random): Tiles {
  for (;;) {
    const tiles = shuffle(Array.from({ length: size * size }, (_, i) => i), random);
    if (canBeSolved(tiles, size) && tiles.filter((n, i) => n === i + 1).length <= 2) return tiles;
  }
}

export function newGame(size: number, players: number, random: () => number = Math.random): Game {
  const puzzle = newPuzzle(size, random);
  const puzzles = [puzzle, mirrored(puzzle, size)].slice(0, players);
  return { size, puzzles, tiles: puzzles[0], turn: 0, moves: 0, results: [] };
}

/** Slides the number, and all between it and the gap, one place on. Each counts as a move. */
export function slide(game: Game, place: number): Game {
  const { size, tiles } = game;
  const gap = tiles.indexOf(0);
  const sameRow = Math.floor(place / size) === Math.floor(gap / size);
  if (place === gap || game.results.length > game.turn || !(sameRow || place % size === gap % size)) return game;
  const step = (sameRow ? 1 : size) * (place > gap ? 1 : -1);
  const next = [...tiles];
  let moves = game.moves;
  for (let i = gap; i !== place; i += step) {
    next[i] = next[i + step];
    moves++;
  }
  next[place] = 0;
  return { ...game, tiles: next, moves, results: solved(next) ? [...game.results, moves] : game.results };
}

export const giveUp = (game: Game): Game => (game.results.length > game.turn ? game : { ...game, results: [...game.results, null] });
export const isOver = (game: Game) => game.results.length === game.puzzles.length;
export const nextPlayer = (game: Game): Game => (game.results.length <= game.turn || isOver(game) ? game : { ...game, turn: game.turn + 1, tiles: game.puzzles[game.turn + 1], moves: 0 });

/** Fewest moves; nobody if everybody gave up. */
export function winners(game: Game): number[] {
  const best = Math.min(...game.results.map((r) => r ?? Infinity));
  return isOver(game) && best < Infinity ? game.results.flatMap((r, p) => (r === best ? [p] : [])) : [];
}
