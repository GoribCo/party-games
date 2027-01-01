import type { Lang } from '@/i18n/strings';
import { netOf, stepsFrom } from './net';

/** `together`: everybody works on one ladder. `race`: everybody has a ladder of their own. */
export type Rule = 'together' | 'race';

export interface GameConfig {
  rule: Rule;
  /** How many steps the shortest way has. */
  steps: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Ladder {
  goal: number;
  /** All words so far, the first one included. */
  way: number[];
}

export interface Game {
  rule: Rule;
  /** The words stay in this language, whatever happens to the rest of the screen. */
  lang: Lang;
  steps: number;
  players: number;
  first: number;
  turn: number;
  /** One for all, or one for each player. */
  ladders: Ladder[];
  /** Turns taken by all players. */
  turns: number;
  winners: number[];
  over: boolean;
}

export const MAX_PLAYERS = 6;
export const MAX_RACERS = 4;
export const STEPS = [3, 4, 5] as const;
/** After so many rounds the race is over, and whoever is closest wins. */
export const MAX_ROUNDS = 15;

export const defaultConfig = (): GameConfig => ({ rule: 'together', steps: 4, names: ['', ''] });

function newLadder(lang: Lang, steps: number, used: number[], random: () => number): Ladder {
  const net = netOf(lang);
  const pick = (from: number[]) => from[Math.floor(random() * from.length)];
  const goal = pick(net.words.map((_, i) => i).filter((i) => !used.includes(i)));
  const far = stepsFrom(net, goal).flatMap((n, i) => (n === steps && !used.includes(i) ? [i] : []));
  return far.length > 0 ? { goal, way: [pick(far)] } : newLadder(lang, steps, used, random);
}

export function newGame(
  { rule, steps }: Pick<GameConfig, 'rule' | 'steps'>,
  players: number,
  lang: Lang,
  first = 0,
  random: () => number = Math.random
): Game {
  const ladders: Ladder[] = [];
  while (ladders.length < (rule === 'race' ? players : 1))
    ladders.push(
      newLadder(
        lang,
        steps,
        ladders.flatMap(({ goal, way }) => [goal, way[0]]),
        random
      )
    );
  return { rule, lang, steps, players, first, turn: first, ladders, turns: 0, winners: [], over: false };
}

export const ladderOf = (game: Game, player: number) => game.ladders[game.rule === 'race' ? player : 0];
export const wordNow = ({ way }: Ladder) => way[way.length - 1];
/** How many steps are left on the shortest way. */
export const stepsLeft = (game: Game, ladder: Ladder) => stepsFrom(netOf(game.lang), ladder.goal)[wordNow(ladder)];

/** The place of a letter that leads closer to the goal. */
export function hintFor(game: Game): number {
  const { letters, next } = netOf(game.lang);
  const ladder = ladderOf(game, game.turn);
  const now = wordNow(ladder);
  const steps = stepsFrom(netOf(game.lang), ladder.goal);
  const better = next[now].find((to) => steps[to] < steps[now])!;
  return letters[now].findIndex((letter, i) => letter !== letters[better][i]);
}

/** One letter becomes another, and that is a new word. In a race the round is played to the end. */
export function climb(game: Game, word: number): Game {
  const ladder = ladderOf(game, game.turn);
  if (game.over || !netOf(game.lang).next[wordNow(ladder)].includes(word)) return game;
  const ladders = game.ladders.map((l) => (l === ladder ? { ...l, way: [...l.way, word] } : l));
  const next: Game = { ...game, ladders, turns: game.turns + 1, turn: (game.turn + 1) % game.players };
  const everybody = Array.from({ length: game.players }, (_, p) => p);
  if (game.rule === 'together') return word === ladder.goal ? { ...next, over: true, winners: everybody } : next;
  if (next.turn !== game.first) return next;
  const left = ladders.map((l) => stepsLeft(next, l));
  const over = left.includes(0) || next.turns === MAX_ROUNDS * game.players;
  return over ? { ...next, over, winners: everybody.filter((p) => left[p] === Math.min(...left)) } : next;
}
