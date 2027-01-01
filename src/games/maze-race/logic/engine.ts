import type { DiceFace } from '@/games/shared/dice/rollDice';
import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** Squares in a row, and rows. */
  size: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const SIZES = [6, 8] as const;
export const MAX_PLAYERS = 4;
/** More walls are taken away than a maze needs, so that there is more than one way. */
const EXTRA = { 6: 5, 8: 9 } as Record<number, number>;

export interface Maze {
  size: number;
  /** For each square, the squares one can walk to. */
  ways: number[][];
}

export interface Game {
  maze: Maze;
  /** The square of each player. Everybody starts in the first corner and runs to the last one. */
  places: number[];
  first: number;
  turn: number;
  /** Steps of the die that are left to walk; 0 means that the die comes first. */
  steps: number;
  /** The squares of this turn, from where it began. */
  path: number[];
  /** Everybody who reached the finish in the last round. */
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ size: 6, names: ['', ''] });
export const finishOf = ({ size }: Maze) => size * size - 1;

const around = (at: number, size: number) => [
  ...(at >= size ? [at - size] : []),
  ...(at % size > 0 ? [at - 1] : []),
  ...(at % size < size - 1 ? [at + 1] : []),
  ...(at < size * (size - 1) ? [at + size] : []),
];

/** Walks by chance through the whole square and leaves a wall wherever it did not walk. */
export function newMaze(size: number, random: () => number = Math.random): Maze {
  const ways: number[][] = Array.from({ length: size * size }, () => []);
  const open = (a: number, b: number) => {
    ways[a].push(b);
    ways[b].push(a);
  };
  const seen = new Set([0]);
  const walk = [0];
  while (walk.length > 0) {
    const at = walk.at(-1)!;
    const [next] = shuffle(
      around(at, size).filter((to) => !seen.has(to)),
      random
    );
    if (next === undefined) {
      walk.pop();
      continue;
    }
    open(at, next);
    seen.add(next);
    walk.push(next);
  }
  const walls = ways.flatMap((to, a) =>
    around(a, size)
      .filter((b) => b > a && !to.includes(b))
      .map((b) => [a, b])
  );
  for (const [a, b] of shuffle(walls, random).slice(0, EXTRA[size])) open(a, b);
  return { size, ways };
}

/** For each square, how many steps it is from the finish. */
export function stepsToFinish(maze: Maze): number[] {
  const steps = maze.ways.map(() => Infinity);
  let edge = [finishOf(maze)];
  for (let n = 0; edge.length > 0; n++) {
    for (const at of edge) steps[at] = n;
    edge = edge.flatMap((at) => maze.ways[at]).filter((at) => steps[at] === Infinity);
  }
  return steps;
}

export const newGame = (size: number, players: number, first = 0, random: () => number = Math.random): Game => ({
  maze: newMaze(size, random),
  places: Array(players).fill(0),
  first,
  turn: first,
  steps: 0,
  path: [],
  winners: [],
});

export const rolled = (game: Game, value: DiceFace): Game =>
  game.steps > 0 || game.winners.length > 0 ? game : { ...game, steps: value, path: [game.places[game.turn]] };

/** One step further. Going back within a turn is fine, but costs steps as well. At the finish the turn is over. */
export function walk(game: Game, to: number): Game {
  const at = game.places[game.turn];
  if (game.steps === 0 || !game.maze.ways[at].includes(to)) return game;
  const finish = finishOf(game.maze);
  const next: Game = {
    ...game,
    places: game.places.with(game.turn, to),
    steps: to === finish ? 0 : game.steps - 1,
    path: [...game.path, to],
  };
  return next.steps > 0 ? next : endTurn(next);
}

/** The shortest way for the player to every square the die can reach, without the square they are on. */
export function routes(game: Game): Map<number, number[]> {
  const from = game.places[game.turn];
  const ways = new Map<number, number[]>([[from, []]]);
  for (const [at, way] of ways)
    if (way.length < game.steps && at !== finishOf(game.maze))
      for (const to of game.maze.ways[at]) if (!ways.has(to)) ways.set(to, [...way, to]);
  ways.delete(from);
  return ways;
}

/** The round is played to the end. Whoever is at the finish already has no need to roll. */
function endTurn(game: Game): Game {
  const turn = (game.turn + 1) % game.places.length;
  const winners = turn === game.first ? game.places.flatMap((at, p) => (at === finishOf(game.maze) ? [p] : [])) : [];
  return { ...game, turn, winners };
}
