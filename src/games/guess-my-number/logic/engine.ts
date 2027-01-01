import { shuffle } from '@/games/shared/logic/shuffle';

export type Player = 0 | 1;

export interface GameConfig {
  /** How long the secret numbers are. */
  digits: number;
  /** One name: that player guesses a number the phone has chosen. Empty for a player without a name of their own. */
  names: string[];
}

export interface Guess {
  number: string;
  /** Digits that are right and in the right place. */
  places: number;
  /** Digits that are right but belong in another place. */
  others: number;
}

export interface Game {
  digits: number;
  /** The number each player looks for: the other player's, or the phone's. Null until it is chosen. */
  targets: (string | null)[];
  guesses: Guess[][];
  first: Player;
  turn: Player;
  /** Empty while the game goes on; both players when they find the number in the same round. */
  winners: Player[];
}

export const DIGIT_CHOICES = [3, 4] as const;

export const defaultConfig = (): GameConfig => ({ digits: 4, names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

export function newGame({ digits, names }: GameConfig, first: Player = 0, random: () => number = Math.random): Game {
  const alone = names.length === 1;
  return {
    digits,
    targets: alone
      ? [
          shuffle([...'0123456789'], random)
            .slice(0, digits)
            .join(''),
        ]
      : [null, null],
    guesses: names.map(() => []),
    first: alone ? 0 : first,
    turn: alone ? 0 : first,
    winners: [],
  };
}

/** The right length, only digits, and every digit once. */
export const isAllowed = (number: string, digits: number) =>
  new RegExp(`^\\d{${digits}}$`).test(number) && new Set(number).size === digits;

/** Who has to choose a secret number now, or null when all have. */
export const nextChooser = (game: Game): Player | null => {
  // the number a player looks for is the other player's
  const missing = game.targets.lastIndexOf(null);
  return missing < 0 ? null : other(missing as Player);
};

/** Keeps a player's secret number for the other one to find. */
export function chooseSecret(game: Game, player: Player, number: string): Game {
  if (nextChooser(game) !== player || !isAllowed(number, game.digits)) return game;
  return { ...game, targets: game.targets.with(other(player), number) };
}

export function compare(secret: string, number: string): Pick<Guess, 'places' | 'others'> {
  const digits = [...number];
  const places = digits.filter((d, i) => secret[i] === d).length;
  return { places, others: digits.filter((d) => secret.includes(d)).length - places };
}

/** A guess by the player whose turn it is. When the first player finds the number, the second still has a last guess. */
export function guess(game: Game, number: string): Game {
  const target = game.targets[game.turn];
  if (game.winners.length > 0 || nextChooser(game) !== null || !target || !isAllowed(number, game.digits)) return game;
  const next: Game = {
    ...game,
    guesses: game.guesses.with(game.turn, [...game.guesses[game.turn], { number, ...compare(target, number) }]),
  };
  if (next.targets.length === 1) return { ...next, winners: hasFound(next, 0) ? [0] : [] };
  next.turn = other(game.turn);
  // a round is over when both have guessed
  return game.turn === game.first ? next : { ...next, winners: ([0, 1] as Player[]).filter((p) => hasFound(next, p)) };
}

export const hasFound = (game: Game, player: Player) => game.guesses[player].at(-1)?.places === game.digits;
