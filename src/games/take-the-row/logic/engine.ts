import { shuffle } from '@/games/shared/logic/shuffle';

/** Whether everybody may see the cards of the player whose turn it is, or the phone is handed over. */
export type Hands = 'open' | 'secret';

export interface GameConfig {
  hands: Hands;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Card {
  color: number;
  value: number;
}

export interface Game {
  /** For each color which of the cards 1 to 4 lie open; the 2 lies there from the start. Null when all rows of this color are taken. */
  rows: (boolean[] | null)[];
  /** Rows of each color that come after this one. */
  more: number[];
  pile: Card[];
  hands: Card[][];
  /** How many rows each player has taken. */
  taken: number[];
  turn: number;
  /** `swapped`: no card fitted, so one was changed. */
  last: { player: number; card: Card; how: 'put' | 'took' | 'swapped' } | null;
  winners: number[];
}

export const MAX_PLAYERS = 4;
export const HAND = 3;
/** So often the row of each color is laid out. */
export const ROUNDS = 2;

export const defaultConfig = (): GameConfig => ({ hands: 'open', names: ['', ''] });

const NEW_ROW = [false, true, false, false];

export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const pile = shuffle(
    Array.from({ length: ROUNDS }, () =>
      [0, 1, 2, 3].flatMap((color) => [1, 3, 4].map((value) => ({ color, value })))
    ).flat(),
    random
  );
  return {
    rows: [0, 1, 2, 3].map(() => NEW_ROW),
    more: Array(4).fill(ROUNDS - 1),
    pile: pile.slice(players * HAND),
    hands: Array.from({ length: players }, (_, p) => pile.slice(p * HAND, (p + 1) * HAND)),
    taken: Array(players).fill(0),
    turn: first,
    last: null,
    winners: [],
  };
}

export const fits = (game: Game, card: Card) => game.rows[card.color]?.[card.value - 1] === false;
/** With no card that fits, a card is changed instead. */
export const mustSwap = (game: Game) => game.pile.length > 0 && !game.hands[game.turn].some((c) => fits(game, c));

/** Plays the card at this place of the hand, or changes it if nothing fits. */
export function play(game: Game, index: number): Game {
  const hand = game.hands[game.turn];
  const card = hand[index];
  if (!card || game.winners.length > 0) return game;
  const player = game.turn;
  if (mustSwap(game)) {
    const [next, ...rest] = game.pile;
    return goOn({
      ...game,
      pile: [...rest, card],
      hands: game.hands.with(player, hand.with(index, next)),
      last: { player, card, how: 'swapped' },
    });
  }
  if (!fits(game, card)) return game;
  const row = game.rows[card.color]!.with(card.value - 1, true);
  const full = row.every(Boolean);
  const more = game.more[card.color];
  return goOn({
    ...game,
    rows: game.rows.with(card.color, !full ? row : more > 0 ? NEW_ROW : null),
    more: full ? game.more.with(card.color, Math.max(0, more - 1)) : game.more,
    pile: game.pile.slice(1),
    hands: game.hands.with(player, game.pile.length > 0 ? hand.with(index, game.pile[0]) : hand.toSpliced(index, 1)),
    taken: full ? game.taken.with(player, game.taken[player] + 1) : game.taken,
    last: { player, card, how: full ? 'took' : 'put' },
  });
}

/** The next player who can do something. The missing cards are always in somebody's hand or in the pile. */
function goOn(game: Game): Game {
  if (game.rows.every((row) => row === null)) {
    const best = Math.max(...game.taken);
    return { ...game, winners: game.taken.flatMap((n, p) => (n === best ? [p] : [])) };
  }
  let turn = game.turn;
  do turn = (turn + 1) % game.hands.length;
  while (!(game.hands[turn].length > 0 && (game.pile.length > 0 || game.hands[turn].some((c) => fits(game, c)))));
  return { ...game, turn };
}
