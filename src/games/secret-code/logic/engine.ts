import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** Digits of the code. */
  digits: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const LENGTHS = [4, 5, 6] as const;
export const MAX_PLAYERS = 4;

export interface Game {
  /** Everybody opens the same safe; no digit comes twice. */
  code: number[];
  /** For each player, which places of the code are laid. */
  found: boolean[][];
  /** The cards to draw from; each player has cards of their own. */
  piles: number[][];
  first: number;
  turn: number;
  /** The card of the latest turn, and the place where it was laid. */
  last: { player: number; card: number; place: number | null } | null;
  winners: number[];
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const defaultConfig = (): GameConfig => ({ digits: 4, names: ['', ''] });

export const newGame = (digits: number, players: number, first = 0, random: () => number = Math.random): Game => ({
  code: shuffle(DIGITS, random).slice(0, digits),
  found: Array.from({ length: players }, () => Array(digits).fill(false)),
  piles: Array.from({ length: players }, () => shuffle(DIGITS, random)),
  first,
  turn: first,
  last: null,
  winners: [],
});

export const foundOf = (game: Game, player: number) => game.found[player].filter(Boolean).length;
export const nextCard = (game: Game) => game.piles[game.turn][0];

/**
 * The next card goes to its place in the code, or away. Each pile holds every digit once,
 * so a game takes ten rounds at the most. The round is always finished.
 */
export function draw(game: Game): Game {
  if (game.winners.length > 0) return game;
  const player = game.turn;
  const [card, ...pile] = game.piles[player];
  const at = game.code.indexOf(card);
  const found = at < 0 ? game.found : game.found.with(player, game.found[player].with(at, true));
  const turn = (player + 1) % found.length;
  const winners = turn === game.first ? found.flatMap((f, p) => (f.every(Boolean) ? [p] : [])) : [];
  return {
    ...game,
    found,
    piles: game.piles.with(player, pile),
    turn,
    last: { player, card, place: at < 0 ? null : at },
    winners,
  };
}
