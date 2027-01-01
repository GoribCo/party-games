import { shuffle } from '@/games/shared/logic/shuffle';

/**
 * `race`: against each other, and whoever turns over every card in order wins.
 * `keep`: a mistake ends the turn but the found cards stay, and most cards win.
 * `together`: everybody against the cards, with as few mistakes as possible.
 */
export type Rule = 'race' | 'keep' | 'together';
export type Player = number;

export interface GameConfig {
  rule: Rule;
  /** How many cards. */
  cards: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rule: Rule;
  players: number;
  /** The number under each place on the table, from 1. */
  cards: number[];
  /** Cards found in order so far: 1 to `found` lie face up. */
  found: number;
  turn: Player;
  /** Cards each player has found with `keep`, or the longest row so far with the other rules. */
  scores: number[];
  mistakes: number;
  /** The place of the wrong card, which lies face up until `turnBack`. */
  wrong: number | null;
}

export const MAX_PLAYERS = 6;
export const CARD_CHOICES = [6, 8, 10, 12] as const;

export const defaultConfig = (): GameConfig => ({ rule: 'race', cards: 8, names: ['', ''] });

export function newGame(
  { rule, cards, names }: Pick<GameConfig, 'rule' | 'cards' | 'names'>,
  first: Player = 0,
  random: () => number = Math.random
): Game {
  return {
    rule,
    players: names.length,
    cards: shuffle(
      Array.from({ length: cards }, (_, i) => i + 1),
      random
    ),
    found: 0,
    turn: first,
    scores: names.map(() => 0),
    mistakes: 0,
    wrong: null,
  };
}

/** Against each other, everybody looks alone, so that nobody learns from another player's turn. A team looks together. */
export const isSecret = (game: Game) => game.rule !== 'together' && game.players > 1;
export const isOver = (game: Game) => game.found === game.cards.length;
export const isFaceUp = (game: Game, place: number) => game.cards[place] <= game.found || place === game.wrong;

/** Turns a card over. The right one stays and the player goes on; a wrong one waits for `turnBack`. */
export function flip(game: Game, place: number): Game {
  if (isOver(game) || game.wrong !== null || !(place in game.cards) || isFaceUp(game, place)) return game;
  if (game.cards[place] !== game.found + 1) return { ...game, wrong: place, mistakes: game.mistakes + 1 };
  const found = game.found + 1;
  const score = game.rule === 'keep' ? game.scores[game.turn] + 1 : Math.max(game.scores[game.turn], found);
  return { ...game, found, scores: game.scores.with(game.turn, score) };
}

/** After a mistake: the card, or with most rules every card, is turned face down again and the next player goes. */
export function turnBack(game: Game): Game {
  if (game.wrong === null) return game;
  return { ...game, wrong: null, found: game.rule === 'keep' ? game.found : 0, turn: (game.turn + 1) % game.players };
}

/** Who has won: everybody when they play together, and more than one player when they have as many cards. */
export function winners(game: Game): Player[] {
  const all = game.scores.map((_, p) => p);
  if (!isOver(game)) return [];
  if (game.rule === 'together') return all;
  return game.rule === 'race' ? [game.turn] : all.filter((p) => game.scores[p] === Math.max(...game.scores));
}
