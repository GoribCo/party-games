import { shuffle } from '@/games/shared/logic/shuffle';

/** `out`: everybody has a few hearts, and the last one left wins. `stay`: nobody is out; fewest bangs win. */
export type Rule = 'out' | 'stay';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MAX_PLAYERS = 8;
/** With `out`, this many bangs and somebody is out. */
export const HEARTS = 2;
/** With `stay`, this many bangs end the game. */
export const ROUNDS = 8;
/** The fuse burns for a time nobody knows, in seconds. */
export const SHORTEST = 15;
export const LONGEST = 45;

export interface Game {
  rule: Rule;
  /** How often the potato has gone off in each player's hands. */
  bangs: number[];
  /** Who has the phone. */
  holder: number;
  /** The topics in the order they come, and the one everybody names things for now. */
  topics: number[];
  topic: number;
  phase: 'ready' | 'running' | 'bang' | 'over';
}

export const defaultConfig = (): GameConfig => ({ rule: 'out', names: ['', '', ''] });
export const newGame = (
  rule: Rule,
  players: number,
  topics: number,
  first = 0,
  random: () => number = Math.random
): Game => ({
  rule,
  bangs: Array(players).fill(0),
  holder: first,
  topics: shuffle([...Array(topics).keys()], random),
  topic: 0,
  phase: 'ready',
});

export const fuse = (random: () => number = Math.random) => SHORTEST + random() * (LONGEST - SHORTEST);
export const isOut = (game: Game, player: number) => game.rule === 'out' && game.bangs[player] >= HEARTS;
export const roundOf = (game: Game) =>
  game.bangs.reduce((sum, n) => sum + n, 0) + (game.phase === 'ready' || game.phase === 'running' ? 1 : 0);

/** Who gets the phone next: the next one who is still in. */
export function nextHolder(game: Game): number {
  const n = game.bangs.length;
  let next = (game.holder + 1) % n;
  while (isOut(game, next) && next !== game.holder) next = (next + 1) % n;
  return next;
}

const nextTopic = (game: Game) => (game.topic + 1) % game.topics.length;
/** Nobody knows anything for this topic: take another one. */
export const otherTopic = (game: Game): Game => (game.phase === 'ready' ? { ...game, topic: nextTopic(game) } : game);
export const light = (game: Game): Game => (game.phase === 'ready' ? { ...game, phase: 'running' } : game);
export const pass = (game: Game): Game => (game.phase === 'running' ? { ...game, holder: nextHolder(game) } : game);

export function bang(game: Game): Game {
  if (game.phase !== 'running') return game;
  const next = { ...game, bangs: game.bangs.with(game.holder, game.bangs[game.holder] + 1) };
  const over =
    game.rule === 'out'
      ? next.bangs.filter((_, p) => !isOut(next, p)).length === 1
      : roundOf({ ...next, phase: 'bang' }) >= ROUNDS;
  return { ...next, phase: over ? 'over' : 'bang' };
}

/** A new potato. It starts with whoever had the last one, or with the next player if they are out. */
export const goOn = (game: Game): Game =>
  game.phase === 'bang'
    ? {
        ...game,
        phase: 'ready',
        topic: nextTopic(game),
        holder: isOut(game, game.holder) ? nextHolder(game) : game.holder,
      }
    : game;

export const winnersOf = (game: Game): number[] => {
  const fewest = Math.min(...game.bangs);
  return game.phase !== 'over'
    ? []
    : game.bangs.flatMap((n, p) => ((game.rule === 'out' ? !isOut(game, p) : n === fewest) ? [p] : []));
};
