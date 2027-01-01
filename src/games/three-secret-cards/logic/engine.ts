import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** Cards in front of each player. */
  cards: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  /** Everybody's face-down cards. Nobody has seen them; a player knows only the cards they put there. */
  hands: number[][];
  pile: number[];
  first: number;
  turn: number;
  /** Rounds that are over, and how many there are. */
  round: number;
  rounds: number;
  /** The card just drawn, while the player still has to choose. */
  drawn: number | null;
  /** The card thrown away, and the place where the new one lies now; null when the drawn card itself was thrown away. */
  last: { player: number; thrown: number; place: number | null } | null;
  winners: number[];
}

export const COUNTS = [3, 4] as const;
export const MAX_PLAYERS = 4;
export const HIGHEST = 10;

export const defaultConfig = (): GameConfig => ({ cards: 3, names: ['', ''] });

/** One round more than there are cards, so there is always a card too many. */
export function newGame(cards: number, players: number, first = 0, random: () => number = Math.random): Game {
  const all = shuffle(
    Array.from({ length: HIGHEST * 4 }, (_, i) => (i % HIGHEST) + 1),
    random
  );
  return {
    hands: Array.from({ length: players }, (_, p) => all.slice(p * cards, (p + 1) * cards)),
    pile: all.slice(players * cards),
    first,
    turn: first,
    round: 0,
    rounds: cards + 1,
    drawn: null,
    last: null,
    winners: [],
  };
}

export const total = (hand: number[]) => hand.reduce((a, b) => a + b, 0);

export const draw = (game: Game): Game =>
  game.drawn !== null || game.winners.length > 0 ? game : { ...game, drawn: game.pile[0], pile: game.pile.slice(1) };

/** Puts the drawn card at this place and throws away the one that lay there, or throws away the drawn card itself. */
export function choose(game: Game, place: number | null): Game {
  if (game.drawn === null || (place !== null && game.hands[game.turn][place] === undefined)) return game;
  const player = game.turn;
  const hands = place === null ? game.hands : game.hands.with(player, game.hands[player].with(place, game.drawn));
  const turn = (player + 1) % hands.length;
  const round = turn === game.first ? game.round + 1 : game.round;
  const totals = hands.map(total);
  const best = Math.max(...totals);
  return {
    ...game,
    hands,
    turn,
    round,
    drawn: null,
    last: { player, thrown: place === null ? game.drawn : game.hands[player][place], place },
    winners: round === game.rounds ? totals.flatMap((n, p) => (n === best ? [p] : [])) : [],
  };
}
