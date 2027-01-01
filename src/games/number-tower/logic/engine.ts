/** `down`: from 100, always take away, lowest wins. `up`: plus and minus take turns, highest wins. */
export type Rule = 'down' | 'up';
/** What gives the numbers: two dice added together, or a card from 0 to 9. */
export type Deal = 'dice' | 'cards';

export interface GameConfig {
  rule: Rule;
  deal: Deal;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rule: Rule;
  /** For each player the number on every floor, from the bottom up. */
  towers: number[][];
  turn: number;
  first: number;
  last: { player: number; value: number; sign: 1 | -1; from: number; to: number } | null;
  /** Everybody with the best top floor; empty while the game goes on. */
  winners: number[];
}

export const FLOORS = 9;
export const START = 100;
export const MAX_PLAYERS = 4;

export const defaultConfig = (): GameConfig => ({ rule: 'up', deal: 'dice', names: ['', ''] });

export const newGame = (rule: Rule, players: number, first = 0): Game => ({
  rule,
  towers: Array.from({ length: players }, () => []),
  turn: first,
  first,
  last: null,
  winners: [],
});

/** Whether the number is added or taken away on this floor. Going up, the first floor counts as plus, then plus and minus take turns. */
export const signOf = (rule: Rule, floor: number): 1 | -1 =>
  rule === 'up' && (floor === 0 || floor % 2 === 1) ? 1 : -1;

/** What a player has now. */
export const topOf = (game: Game, player: number) => game.towers[player].at(-1) ?? (game.rule === 'down' ? START : 0);

/** The next floor of whoever's turn it is. */
export function build(game: Game, value: number): Game {
  if (game.winners.length > 0) return game;
  const player = game.turn;
  const from = topOf(game, player);
  const sign = signOf(game.rule, game.towers[player].length);
  const to = from + sign * value;
  const next: Game = {
    ...game,
    towers: game.towers.with(player, [...game.towers[player], to]),
    turn: (player + 1) % game.towers.length,
    last: { player, value, sign, from, to },
  };
  if (next.towers.some((tower) => tower.length < FLOORS)) return next;
  const tops = next.towers.map((_, p) => topOf(next, p));
  const best = game.rule === 'down' ? Math.min(...tops) : Math.max(...tops);
  return { ...next, winners: tops.flatMap((n, p) => (n === best ? [p] : [])) };
}

export const drawCard = (random: () => number = Math.random) => Math.floor(random() * 10);
