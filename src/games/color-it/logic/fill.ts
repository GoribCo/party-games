import { shuffle } from '../../shared/shuffle';
import type { Rule } from './config';

export type FillRule = Exclude<Rule, 'kites'>;

export interface Fill {
  rule: FillRule;
  /** How many parts each player has filled. */
  filled: number[];
  /** Everybody's own pile of cards; only for lines. */
  piles: number[][];
  first: number;
  turn: number;
  /** The dice or the card of the latest turn, and how many parts they filled. */
  last: { player: number; shown: number[]; added: number } | null;
  /** Everybody whose board is full at the end of a round; empty while the game goes on. */
  winners: number[];
}

/** The parts of each caterpillar on a board. */
export const CATERPILLARS = [3, 2, 4, 3, 1, 4, 2, 3];
export const LINES = 40;
const CARDS = Array.from({ length: 20 }, (_, i) => i % 10);

export const partsOf = (rule: FillRule) => (rule === 'lines' ? LINES : CATERPILLARS.reduce((a, b) => a + b));

export function newFill(rule: FillRule, players: number, first = 0, random: () => number = Math.random): Fill {
  return { rule, filled: Array(players).fill(0), piles: Array.from({ length: players }, () => (rule === 'lines' ? shuffle(CARDS, random) : [])), first, turn: first, last: null, winners: [] };
}

/** Two dice: the difference between them is colored. More than there is room for is fine. */
export function rollPair(game: Fill, a: number, b: number): Fill {
  if (game.winners.length > 0) return game;
  return add(game, [Math.max(a, b), Math.min(a, b)], Math.min(Math.abs(a - b), partsOf(game.rule) - game.filled[game.turn]));
}

/** The next card: that many lines are crossed out. A card higher than the lines left does nothing. */
export function drawCard(game: Fill, random: () => number = Math.random): Fill {
  if (game.winners.length > 0) return game;
  const [card, ...pile] = game.piles[game.turn];
  const next = { ...game, piles: game.piles.with(game.turn, pile.length > 0 ? pile : shuffle(CARDS, random)) };
  return add(next, [card], card <= partsOf(game.rule) - game.filled[game.turn] ? card : 0);
}

/** The round is always finished, so that everybody has played equally often. */
function add(game: Fill, shown: number[], added: number): Fill {
  const player = game.turn;
  const filled = game.filled.with(player, game.filled[player] + added);
  const turn = (player + 1) % filled.length;
  return { ...game, filled, turn, last: { player, shown, added }, winners: turn === game.first ? filled.flatMap((n, p) => (n === partsOf(game.rule) ? [p] : [])) : [] };
}
