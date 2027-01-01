import { shuffle } from '@/games/shared/logic/shuffle';

/**
 * `next`: three cards at a time, and they have to follow one after the other.
 * `any`: one card at a time. Every lower card fits, but then there is less room below it.
 */
export type Rule = 'next' | 'any';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** Places for everybody. */
export const PLACES = 5;
export const MAX_PLAYERS = 4;
/** The cards go from 1 to this number. */
export const HIGHEST: Record<Rule, number> = { next: 9, any: 20 };
/** How many cards a player draws. */
export const DRAWN: Record<Rule, number> = { next: 3, any: 1 };
export const ROUNDS = 20;

export interface Game {
  rule: Rule;
  /** For each player the cards laid so far, from the highest down. */
  rows: number[][];
  /** With `next`, the number everybody starts with. */
  starts: number[];
  pile: number[];
  first: number;
  turn: number;
  rounds: number;
  /** The card just drawn, while the player may lay it or put it away. */
  card: number | null;
  /** The cards of the last turn, and how many of them were laid. */
  last: { player: number; cards: number[]; laid: number } | null;
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'next', names: ['', ''] });

/** All the cards, often enough to last for a while. */
const newPile = (rule: Rule, random: () => number) =>
  shuffle(
    Array.from({ length: 4 * HIGHEST[rule] }, (_, i) => (i % HIGHEST[rule]) + 1),
    random
  );

export function newGame(rule: Rule, players: number, first = 0, random: () => number = Math.random): Game {
  // everybody counts down from a number of their own
  const starts = shuffle([5, 6, 7, 8, 9], random).slice(0, players);
  return {
    rule,
    rows: Array.from({ length: players }, () => []),
    starts,
    pile: newPile(rule, random),
    first,
    turn: first,
    rounds: 0,
    card: null,
    last: null,
    winners: [],
  };
}

/** With `next`, the only card that fits; null when all places are taken. */
export const needed = (game: Game, player: number) =>
  game.rows[player].length === PLACES ? null : game.starts[player] - game.rows[player].length;

export function fits(game: Game, card: number): boolean {
  const row = game.rows[game.turn];
  if (row.length === PLACES) return false;
  return game.rule === 'next' ? card === needed(game, game.turn) : row.length === 0 || card < row.at(-1)!;
}

/** Draws the cards. With `next` all that fit are laid by themselves, with `any` the player decides when the card fits. */
export function draw(game: Game, random: () => number = Math.random): Game {
  if (game.card !== null || game.winners.length > 0) return game;
  const count = DRAWN[game.rule];
  const pile = game.pile.length < count ? newPile(game.rule, random) : game.pile;
  const cards = pile.slice(0, count);
  const next = { ...game, pile: pile.slice(count) };
  if (game.rule === 'any') return fits(game, cards[0]) ? { ...next, card: cards[0] } : endTurn(next, cards, []);
  const laid: number[] = [];
  for (const card of cards.toSorted((a, b) => b - a))
    if (game.rows[game.turn].length + laid.length < PLACES && card === needed(game, game.turn)! - laid.length)
      laid.push(card);
  return endTurn(next, cards, laid);
}

/** Lays the card, or puts it away. */
export function put(game: Game, lay: boolean): Game {
  return game.card === null ? game : endTurn({ ...game, card: null }, [game.card], lay ? [game.card] : []);
}

function endTurn(game: Game, cards: number[], laid: number[]): Game {
  const player = game.turn;
  const rows = game.rows.with(player, [...game.rows[player], ...laid]);
  const turn = (player + 1) % rows.length;
  const next: Game = { ...game, rows, turn, last: { player, cards, laid: laid.length } };
  if (turn !== game.first) return next;
  const rounds = game.rounds + 1;
  const most = Math.max(...rows.map((row) => row.length));
  return {
    ...next,
    rounds,
    winners: most === PLACES || rounds === ROUNDS ? rows.flatMap((row, p) => (row.length === most ? [p] : [])) : [],
  };
}
