import { shuffle } from '@/games/shared/logic/shuffle';

/** Face-down cards of four colors with 1 to 5, each player with all twenty. A place has the number of the card that belongs there. */
export const COLORS = 4;
export const NUMBERS = 5;
export const PLACES = COLORS * NUMBERS;
export const colorOf = (card: number) => card % COLORS;
export const numberOf = (card: number) => Math.floor(card / COLORS) + 1;

export interface Places {
  /** For each player: the card that lies at every place. */
  boards: number[][];
  /** For each player: the places that are done. */
  done: boolean[][];
  /** The card in the player's hand. */
  held: number | null;
  /** The place where this turn began; it is empty now. */
  hole: number | null;
  first: number;
  turn: number;
  winners: number[];
}

export const newPlaces = (players: number, first = 0, random: () => number = Math.random): Places => ({
  boards: Array.from({ length: players }, () =>
    shuffle(
      Array.from({ length: PLACES }, (_, i) => i),
      random
    )
  ),
  done: Array.from({ length: players }, () => Array(PLACES).fill(false)),
  held: null,
  hole: null,
  first,
  turn: first,
  winners: [],
});

export const doneCount = (done: boolean[]) => done.filter(Boolean).length;

/**
 * Without a card in hand: takes any face-down card. With one: puts it at its place and goes on with the card that lay there.
 * When the last card goes into the hole where the turn began, the turn is over.
 */
export function tap(game: Places, place: number): Places {
  const { turn, held, hole } = game;
  if (game.winners.length > 0 || game.done[turn][place]) return game;
  const card = game.boards[turn][place];
  if (held === null) return { ...game, held: card, hole: place };
  if (held !== place) return game;
  const done = game.done.with(turn, game.done[turn].with(place, true));
  if (place !== hole) return { ...game, done, held: card };
  const next = (turn + 1) % done.length;
  // the round is always finished, so that everybody has had equally many turns
  return {
    ...game,
    done,
    held: null,
    hole: null,
    turn: next,
    winners: next === game.first ? done.flatMap((d, p) => (doneCount(d) === PLACES ? [p] : [])) : [],
  };
}
