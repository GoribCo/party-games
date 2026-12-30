import type { DiceFace } from '../../shared/rollDice';

export type GameStatus = 'home' | 'setup' | 'playing' | 'results';

export type { DiceFace };

export type DiceResult = DiceFace;

export interface Player {
  id: string;
  /** Empty for a player without a name of their own, such as "Player 2". */
  name: string;
  colorIndex: number;
  /** Running totals, one per filled scoop, bottom (next to the cone) first. */
  scoops: number[];
  finished: boolean;
  /** Total dice rolls taken by this player. */
  rollsTaken: number;
}

export interface PlayerRanking {
  player: Player;
  rank: number;
  total: number;
}

/** What to tell the players; the screen says it in their language. Players are given by their place in the list. */
export type Message =
  | { kind: 'start'; player: number }
  | { kind: 'rolled'; player: number; roll: number; before: number; next: number }
  | { kind: 'melted'; player: number; after: number; next: number };

export interface GameState {
  status: GameStatus;
  players: Player[];
  activePlayerIndex: number;
  turnNumber: number;
  rankings: PlayerRanking[];
  /** Latest dice value rolled, null at the start of a turn. */
  lastRoll: DiceResult[] | null;
  rule: Rule;
  message: Message | null;
  /** Whether the dice is currently animating. */
  rolling: boolean;
  /** Scoops per cone for this game. */
  stackSize: number;
}

/** `two`: two dice at once. `melt`: a 1 takes the top scoop away. */
export type Rule = 'classic' | 'two' | 'melt';

export interface GameConfig {
  rule: Rule;
  playerCount: number;
  stackSize: number;
  playerNames: string[];
}
