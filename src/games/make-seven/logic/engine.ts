import { shuffle } from '@/games/shared/logic/shuffle';

/** `plus`: cards are only added. `both`: they can be taken away as well. `fives`: like `both`, but ten fives instead of seven sevens. */
export type Rule = 'plus' | 'both' | 'fives';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rule: Rule;
  hands: number[][];
  pile: number[];
  used: number[];
  /** How many sevens each player has, or fives. */
  sevens: number[];
  turn: number;
  /** The card just drawn, as its place in the hand; null until the player has drawn. */
  drawn: number | null;
  /** What the last player did: the cards of a seven, or none. */
  last: { player: number; terms: number[] | null } | null;
  winners: number[];
}

/** The number to make. */
export const targetOf = (rule: Rule) => (rule === 'fives' ? 5 : 7);
/** How many cards with that number lie on the table at the start. */
export const stackOf = (rule: Rule) => (rule === 'fives' ? 10 : 7);
export const HAND = 3;
/** With this many cards after the turn, one has to be put away. */
export const LIMIT = 6;
export const MAX_PLAYERS = 4;
/** For two players more than half are enough: four sevens, or six fives. */
const enoughOf = (rule: Rule) => Math.floor(stackOf(rule) / 2) + 1;

export const defaultConfig = (): GameConfig => ({ rule: 'plus', names: ['', ''] });

const CARDS: Record<Rule, number[]> = {
  plus: [1, 2, 3, 4, 5, 6],
  both: [1, 2, 3, 4, 5, 6, 8, 9],
  fives: [1, 2, 3, 4, 6, 7, 8, 9],
};
const newPile = (rule: Rule) => CARDS[rule].flatMap((n) => Array<number>(rule === 'plus' ? 8 : 6).fill(n));

export function newGame(rule: Rule, players: number, first = 0, random: () => number = Math.random): Game {
  const pile = shuffle(newPile(rule), random);
  return {
    rule,
    hands: Array.from({ length: players }, (_, p) => pile.slice(p * HAND, (p + 1) * HAND)),
    pile: pile.slice(players * HAND),
    used: [],
    sevens: Array(players).fill(0),
    turn: first,
    drawn: null,
    last: null,
    winners: [],
  };
}

export const sevensLeft = (game: Game) => stackOf(game.rule) - game.sevens.reduce((a, b) => a + b, 0);

/** How these cards make seven, or five, cards to take away as negative numbers and at the end; null when they do not. */
export function makesSeven(rule: Rule, cards: number[]): number[] | null {
  if (cards.length < 2) return null;
  for (let less = 0; less < 2 ** cards.length; less++) {
    const terms = cards.map((n, i) => (less & (2 ** i) ? -n : n));
    if (terms.reduce((a, b) => a + b) === targetOf(rule))
      return terms.sort((a, b) => Math.sign(b) - Math.sign(a) || b - a);
    if (rule === 'plus') break;
  }
  return null;
}

/** Every turn starts with a card from the pile. */
export function draw(game: Game, random: () => number = Math.random): Game {
  if (game.drawn !== null || game.winners.length > 0) return game;
  const [card, ...pile] = game.pile.length > 0 ? game.pile : shuffle(game.used, random);
  const hand = [...game.hands[game.turn], card];
  return {
    ...game,
    hands: game.hands.with(game.turn, hand),
    pile,
    used: game.pile.length > 0 ? game.used : [],
    drawn: hand.length - 1,
  };
}

/** Pays with cards that make seven, given as places in the hand. That ends the turn. */
export function take(game: Game, places: number[]): Game {
  const hand = game.hands[game.turn];
  const terms = makesSeven(
    game.rule,
    places.map((i) => hand[i])
  );
  if (game.drawn === null || game.winners.length > 0 || terms === null) return game;
  const sevens = game.sevens.with(game.turn, game.sevens[game.turn] + 1);
  const next = {
    ...game,
    sevens,
    hands: game.hands.with(
      game.turn,
      hand.filter((_, i) => !places.includes(i))
    ),
    used: [...game.used, ...places.map((i) => hand[i])],
  };
  const over = sevensLeft(next) === 0 || (sevens.length === 2 && sevens[game.turn] === enoughOf(game.rule));
  return {
    ...endTurn(next, terms),
    winners: over ? sevens.flatMap((n, p) => (n === Math.max(...sevens) ? [p] : [])) : [],
  };
}

export const mustPutAway = (game: Game) => game.drawn !== null && game.hands[game.turn].length >= LIMIT;

/** Keeps every card. Not allowed with a full hand. */
export const keep = (game: Game): Game =>
  game.drawn === null || game.winners.length > 0 || mustPutAway(game) ? game : endTurn(game, null);

/** With a full hand one card goes away. */
export function putAway(game: Game, place: number): Game {
  const hand = game.hands[game.turn];
  if (!mustPutAway(game) || hand[place] === undefined) return game;
  return endTurn(
    { ...game, hands: game.hands.with(game.turn, hand.toSpliced(place, 1)), used: [...game.used, hand[place]] },
    null
  );
}

const endTurn = (game: Game, terms: number[] | null): Game => ({
  ...game,
  turn: (game.turn + 1) % game.hands.length,
  drawn: null,
  last: { player: game.turn, terms },
});
