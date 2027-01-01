import { shuffle } from '@/games/shared/logic/shuffle';

/**
 * What happens when nobody can throw a card away: `draw` takes a new card, `plain` does nothing.
 * `called`: no die; one number card is turned over for everybody at once.
 */
export type Rule = 'draw' | 'plain' | 'called';
export type Player = number;

export interface GameConfig {
  rule: Rule;
  /** Cards for each player at the start. */
  cards: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Card {
  id: number;
  /** 1 to 6, like the die, or 1 to 9 when cards are called. */
  number: number;
  /** The colour, 0 to 3. It is only for the eye. */
  suit: number;
}

export interface Game {
  rule: Rule;
  hands: Card[][];
  turn: Player;
  /** Numbers still to be called; empty with the die. */
  deck: number[];
  /** The latest roll or call: the cards it threw away, or the card it cost. */
  last: { player: Player; number: number; thrown: Card[]; drawn: Card | null } | null;
  /** The first empty hand. Called cards can empty several at once. */
  winners: Player[];
  nextId: number;
}

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;
export const CARD_CHOICES = [5, 7, 9] as const;
/** A full hand does not grow any more. */
export const MAX_HAND = 12;
/** Called cards go from 1 to this. Each number comes once, so everybody is done after the last one. */
export const CALLED = 9;

export const defaultConfig = (): GameConfig => ({ rule: 'draw', cards: 5, names: ['', ''] });

const newCard = (id: number, random: () => number, highest = 6): Card => ({
  id,
  number: Math.floor(random() * highest) + 1,
  suit: Math.floor(random() * 4),
});
const sorted = (hand: Card[]) => hand.toSorted((a, b) => a.number - b.number || a.suit - b.suit || a.id - b.id);

export function newGame(
  { rule, cards, names }: GameConfig,
  first: Player = 0,
  random: () => number = Math.random
): Game {
  const hands = names.map((_, p) =>
    sorted(Array.from({ length: cards }, (_, i) => newCard(p * cards + i, random, rule === 'called' ? CALLED : 6)))
  );
  const deck =
    rule === 'called'
      ? shuffle(
          Array.from({ length: CALLED }, (_, i) => i + 1),
          random
        )
      : [];
  return { rule, hands, deck, turn: first, last: null, winners: [], nextId: names.length * cards };
}

/** The player whose turn it is has rolled this number: every card with it is thrown away. */
export function play(game: Game, number: number, random: () => number = Math.random): Game {
  if (game.winners.length > 0 || game.rule === 'called') return game;
  const player = game.turn;
  const hand = game.hands[player];
  const thrown = hand.filter((card) => card.number === number);
  const drawn =
    thrown.length === 0 && game.rule === 'draw' && hand.length < MAX_HAND ? newCard(game.nextId, random) : null;
  const rest = drawn ? sorted([...hand, drawn]) : hand.filter((card) => card.number !== number);
  const won = rest.length === 0;
  return {
    ...game,
    hands: game.hands.with(player, rest),
    turn: won ? player : (player + 1) % game.hands.length,
    last: { player, number, thrown, drawn },
    winners: won ? [player] : [],
    nextId: game.nextId + (drawn ? 1 : 0),
  };
}

/** Turns over the next number card: everybody throws away every card with it. */
export function call(game: Game): Game {
  if (game.winners.length > 0 || game.deck.length === 0) return game;
  const [number, ...deck] = game.deck;
  const hands = game.hands.map((hand) => hand.filter((card) => card.number !== number));
  return {
    ...game,
    hands,
    deck,
    turn: (game.turn + 1) % game.hands.length,
    last: {
      player: game.turn,
      number,
      thrown: game.hands.flat().filter((card) => card.number === number),
      drawn: null,
    },
    winners: hands.flatMap((hand, p) => (hand.length === 0 ? [p] : [])),
  };
}

/** Fewest cards first. */
export const ranking = (game: Game): Player[] =>
  game.hands.map((_, p) => p).sort((a, b) => game.hands[a].length - game.hands[b].length || a - b);
