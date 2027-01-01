import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Ask {
  player: number;
  /** Who was asked. */
  from: number;
  number: number;
  /** How many cards they gave; with none the player drew one. */
  got: number;
  /** The number of a set that is complete now. */
  set: number | null;
}

export interface Game {
  hands: number[][];
  pile: number[];
  /** The numbers of which each player has laid down all four cards. */
  sets: number[][];
  turn: number;
  /** What has happened since the turn began, for everybody to know. */
  asks: Ask[];
  /** The card drawn after a wrong guess, seen only by the player; the turn is over then. */
  drawn: number | null;
  done: boolean;
  winners: number[];
}

export const MAX_PLAYERS = 4;
/** Different numbers in the game for so many players. */
const NUMBERS: Record<number, number> = { 2: 6, 3: 7, 4: 8 };
const HAND = 5;
export const SET = 4;

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });

const sorted = (cards: number[]) => [...cards].sort((a, b) => a - b);
const countOf = (hand: number[], number: number) => hand.filter((c) => c === number).length;

export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const cards = shuffle(
    Array.from({ length: NUMBERS[players] * 4 }, (_, i) => (i % NUMBERS[players]) + 1),
    random
  );
  const hands = Array.from({ length: players }, (_, p) => sorted(cards.slice(p * HAND, (p + 1) * HAND)));
  // very rarely somebody is dealt a whole set: deal again
  if (hands.some((h) => h.some((c) => countOf(h, c) === SET))) return newGame(players, first, random);
  return {
    hands,
    pile: cards.slice(players * HAND),
    sets: Array.from({ length: players }, () => []),
    turn: first,
    asks: [],
    drawn: null,
    done: false,
    winners: [],
  };
}

export const canAsk = (game: Game, from: number, number: number) =>
  game.winners.length === 0 &&
  !game.done &&
  from !== game.turn &&
  game.hands[from]?.length > 0 &&
  game.hands[game.turn].includes(number);

/** Asks somebody for a number of one's own. With cards from them the player goes on, otherwise draws one and the turn is over. */
export function ask(game: Game, from: number, number: number): Game {
  if (!canAsk(game, from, number)) return game;
  const player = game.turn;
  const got = countOf(game.hands[from], number);
  const drawn = got === 0 ? (game.pile[0] ?? null) : null;
  const added = got > 0 ? Array<number>(got).fill(number) : drawn === null ? [] : [drawn];
  const hand = sorted([...game.hands[player], ...added]);
  const complete = added.length > 0 && countOf(hand, added[0]) === SET ? added[0] : null;
  let hands = game.hands
    .with(
      from,
      game.hands[from].filter((c) => c !== number)
    )
    .with(player, complete === null ? hand : hand.filter((c) => c !== complete));
  let pile = drawn === null ? game.pile : game.pile.slice(1);
  // whoever has no cards left draws one, as long as there are any
  hands = hands.map((h) => {
    if (h.length > 0 || pile.length === 0) return h;
    const [card, ...rest] = pile;
    pile = rest;
    return [card];
  });
  const sets = complete === null ? game.sets : game.sets.with(player, [...game.sets[player], complete]);
  const next: Game = {
    ...game,
    hands,
    pile,
    sets,
    asks: [...game.asks, { player, from, number, got, set: complete }],
    drawn,
    done: got === 0 || hands[player].length === 0 || hands.every((h, p) => p === player || h.length === 0),
  };
  if (hands.some((h) => h.length > 0)) return next;
  const best = Math.max(...sets.map((s) => s.length));
  return { ...next, winners: sets.flatMap((s, p) => (s.length === best ? [p] : [])) };
}

/** The next player with cards. */
export function endTurn(game: Game): Game {
  if (!game.done || game.winners.length > 0) return game;
  let turn = game.turn;
  do turn = (turn + 1) % game.hands.length;
  while (game.hands[turn].length === 0);
  return { ...game, turn, asks: [], drawn: null, done: false };
}
