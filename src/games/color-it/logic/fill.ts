import { shuffle } from '@/games/shared/logic/shuffle';
import type { Rule } from './config';

export type FillRule = Exclude<Rule, 'kites'>;

/** For candies a card has a color too, otherwise it is a number only. */
export interface Card {
  value: number;
  color: number;
}

export interface Fill {
  rule: FillRule;
  /** How many parts each player has filled. */
  filled: number[];
  /** Only for candies: how many of each color each player has taken. */
  taken: number[][];
  /** Everybody's own pile of cards; only for lines and candies. */
  piles: Card[][];
  first: number;
  turn: number;
  /** Rolls or cards left in this turn. */
  left: number;
  /** The dice or the card of the latest turn, and how many parts they filled. */
  last: {
    player: number;
    shown: number[];
    color: number;
    added: number;
    /** Only for the box: which of the dice landed in it. */ inside?: boolean[];
  } | null;
  /** Everybody who has won; empty while the game goes on. */
  winners: number[];
}

/** The parts of each caterpillar on a board. */
export const CATERPILLARS = [3, 2, 4, 3, 1, 4, 2, 3];
/** The balls in each row of a tree, from the bottom; the last one is the star. */
export const TREE = [6, 5, 4, 3, 2, 1, 1];
/** The dots of each circle: each is joined with every other one. */
export const CIRCLES = [2, 4, 3, 4, 3, 4];
export const linesIn = (dots: number) => (dots * (dots - 1)) / 2;
/** How many candies of each color. */
export const CANDIES = [4, 4, 4, 3];
export const PRESENT = { columns: 7, rows: 7 };
/** The squares to cross out when dice are thrown into the box, and how often a die lands in it. */
export const SQUARES = { columns: 5, rows: 10 };
const HITS = 2 / 3;

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const PARTS: Record<FillRule, number> = {
  caterpillars: sum(CATERPILLARS),
  lines: 40,
  trees: sum(TREE),
  circles: sum(CIRCLES.map(linesIn)),
  candies: sum(CANDIES),
  box: SQUARES.columns * SQUARES.rows,
  present: PRESENT.columns * PRESENT.rows,
};
export const partsOf = (rule: FillRule) => PARTS[rule];

const LINE_CARDS: Card[] = Array.from({ length: 20 }, (_, i) => ({ value: i % 10, color: 0 }));
const CANDY_CARDS: Card[] = Array.from({ length: 24 }, (_, i) => ({
  value: (i % 3) + 1,
  color: Math.floor(i / 3) % 4,
}));
const cardsOf = (rule: FillRule) => (rule === 'lines' ? LINE_CARDS : rule === 'candies' ? CANDY_CARDS : []);

export const usesCards = (rule: FillRule) => rule === 'lines' || rule === 'candies';

export function newFill(rule: FillRule, players: number, first = 0, random: () => number = Math.random): Fill {
  return {
    rule,
    filled: Array(players).fill(0),
    taken: Array.from({ length: players }, () => CANDIES.map(() => 0)),
    piles: Array.from({ length: players }, () => shuffle(cardsOf(rule), random)),
    first,
    turn: first,
    left: 1,
    last: null,
    winners: [],
  };
}

/** How many parts are still empty for whoever plays: on the present, for both together. */
const room = (game: Fill) => partsOf(game.rule) - (game.rule === 'present' ? sum(game.filled) : game.filled[game.turn]);

/** Two dice: the difference between them is colored. More than there is room for is fine. */
export function rollPair(game: Fill, a: number, b: number): Fill {
  if (game.winners.length > 0) return game;
  return add(game, [Math.max(a, b), Math.min(a, b)], Math.min(Math.abs(a - b), room(game)));
}

/** Two dice thrown at the box: only what lands in it counts. */
export function throwPair(game: Fill, a: number, b: number, random: () => number = Math.random): Fill {
  if (game.winners.length > 0) return game;
  const inside = [random() < HITS, random() < HITS];
  const next = add(game, [a, b], Math.min((inside[0] ? a : 0) + (inside[1] ? b : 0), room(game)));
  return { ...next, last: { ...next.last!, inside } };
}

/** One die: that many parts are colored. More than there is room for is fine. */
export function rollOne(game: Fill, value: number): Fill {
  return game.winners.length > 0 ? game : add(game, [value], Math.min(value, room(game)));
}

/** The next card. Lines: a card higher than the lines left does nothing. Candies: it takes that many of its color, or as many as there are. */
export function drawCard(game: Fill, random: () => number = Math.random): Fill {
  if (game.winners.length > 0) return game;
  const [card, ...pile] = game.piles[game.turn];
  const next = {
    ...game,
    piles: game.piles.with(game.turn, pile.length > 0 ? pile : shuffle(cardsOf(game.rule), random)),
  };
  if (game.rule === 'lines') return add(next, [card.value], card.value <= room(game) ? card.value : 0);
  const taken = game.taken[game.turn];
  const added = Math.min(card.value, CANDIES[card.color] - taken[card.color]);
  return add(
    { ...next, taken: game.taken.with(game.turn, taken.with(card.color, taken[card.color] + added)) },
    [card.value],
    added,
    card.color
  );
}

function add(game: Fill, shown: number[], added: number, color = 0): Fill {
  const player = game.turn;
  const filled = game.filled.with(player, game.filled[player] + added);
  const next = { ...game, filled, last: { player, shown, color, added } };
  if (game.rule === 'present') {
    // the first player rolls once, then everybody rolls twice: that makes up for the start
    const winners =
      sum(filled) === partsOf('present') ? filled.flatMap((n, p) => (n === Math.max(...filled) ? [p] : [])) : [];
    return game.left > 1 ? { ...next, left: game.left - 1, winners } : { ...next, left: 2, turn: 1 - player, winners };
  }
  // the round is always finished, so that everybody has played equally often
  const turn = (player + 1) % filled.length;
  return {
    ...next,
    turn,
    winners: turn === game.first ? filled.flatMap((n, p) => (n === partsOf(game.rule) ? [p] : [])) : [],
  };
}
