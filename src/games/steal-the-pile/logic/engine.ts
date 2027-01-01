import { shuffle } from '@/games/shared/logic/shuffle';

/** Whether everybody may see the cards of the player whose turn it is, or the phone is handed over. */
export type Hands = 'open' | 'secret';

export interface GameConfig {
  hands: Hands;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  /** Cards nobody has yet. */
  pile: number[];
  /** Open cards in the middle. */
  table: number[];
  hands: number[][];
  /** Everybody's own pile, the open card last. */
  piles: number[][];
  turn: number;
  /** `from`: whose pile was stolen. `count`: how many cards the player got. */
  last: { player: number; card: number; how: 'stole' | 'took' | 'left'; from: number | null; count: number } | null;
  winners: number[];
}

export const MAX_PLAYERS = 4;
export const HIGHEST = 8;
export const HAND = 3;
const TABLE = 4;

export const defaultConfig = (): GameConfig => ({ hands: 'open', names: ['', ''] });

export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const cards = shuffle(
    Array.from({ length: HIGHEST * 4 }, (_, i) => (i % HIGHEST) + 1),
    random
  );
  const dealt = TABLE + players * HAND;
  return {
    table: cards.slice(0, TABLE),
    hands: Array.from({ length: players }, (_, p) => cards.slice(TABLE + p * HAND, TABLE + (p + 1) * HAND)),
    pile: cards.slice(dealt),
    piles: Array.from({ length: players }, () => []),
    turn: first,
    last: null,
    winners: [],
  };
}

/** What a card would do: steal the largest pile with the same number on top, take one from the table, or stay there. */
export function effect(game: Game, card: number): { how: 'stole' | 'took' | 'left'; from: number | null } {
  const from = game.piles.reduce<number | null>(
    (best, pile, p) =>
      p !== game.turn && pile.at(-1) === card && pile.length > (best === null ? 0 : game.piles[best].length) ? p : best,
    null
  );
  return from !== null ? { how: 'stole', from } : { how: game.table.includes(card) ? 'took' : 'left', from: null };
}

export function play(game: Game, index: number): Game {
  const player = game.turn;
  const hand = game.hands[player];
  const card = hand[index];
  if (card === undefined || game.winners.length > 0) return game;
  const { how, from } = effect(game, card);
  const got = how === 'left' ? [] : how === 'took' ? [card, card] : [...game.piles[from!], card];
  const piles = (from === null ? game.piles : game.piles.with(from, [])).with(player, [...game.piles[player], ...got]);
  const hands = game.hands.with(
    player,
    game.pile.length > 0 ? hand.with(index, game.pile[0]) : hand.toSpliced(index, 1)
  );
  const next: Game = {
    ...game,
    pile: game.pile.slice(1),
    table:
      how === 'left'
        ? [...game.table, card]
        : how === 'took'
          ? game.table.toSpliced(game.table.indexOf(card), 1)
          : game.table,
    hands,
    piles,
    last: { player, card, how, from, count: got.length },
  };
  if (hands.some((h) => h.length > 0)) {
    let turn = player;
    do turn = (turn + 1) % hands.length;
    while (hands[turn].length === 0);
    return { ...next, turn };
  }
  const best = Math.max(...piles.map((p) => p.length));
  return { ...next, winners: piles.flatMap((p, i) => (p.length === best ? [i] : [])) };
}
