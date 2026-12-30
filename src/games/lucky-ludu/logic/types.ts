import type { DiceFace } from '../../shared/rollDice';

export type GameStatus = 'home' | 'setup' | 'playing' | 'results';

export type { DiceFace };

export type DiceResult = DiceFace;

export interface Slot {
  value: DiceFace;
  filled: boolean;
}

export interface Fold {
  id: number;
  slots: Slot[];
}

export interface Player {
  id: string;
  /** Empty for a player without a name of their own, such as "Player 2". */
  name: string;
  colorIndex: number;
  folds: Fold[];
  finished: boolean;
  /** Turn number (1-based) when the player finished, for ranking tie-break. */
  finishedAtTurn: number | null;
  /** Total coins placed, used for stats on the results screen. */
  coinsPlaced: number;
  /** Total dice rolls taken by this player. */
  rollsTaken: number;
}

export type Screen = Exclude<GameStatus, 'home'> | 'home';

export interface PlayerRanking {
  player: Player;
  rank: number;
  totalSlots: number;
  filledSlots: number;
}

/** What to tell the players; the screen says it in their language. Players are given by their place in the list. */
export type Message =
  | { kind: 'turn'; player: number }
  | { kind: 'filled'; roll: DiceResult }
  | { kind: 'taken'; roll: DiceResult; next: number }
  | { kind: 'again' }
  | { kind: 'knocked'; roll: DiceResult; victim: number; next: number }
  | { kind: 'complete'; player: number; next: number };

export interface GameState {
  status: GameStatus;
  players: Player[];
  activePlayerIndex: number;
  turnNumber: number;
  rankings: PlayerRanking[];
  /** Latest dice value rolled, null at the start of a turn. */
  lastRoll: DiceResult | null;
  /** Human-readable feedback for the most recent action. */
  message: Message | null;
  /** Whether the dice is currently animating. */
  rolling: boolean;
  /** The number of folds configured for this game. */
  foldCount: number;
  rule: Rule;
}

/** `six`: a six always rolls again. `knock`: a number you have already covered knocks a pawn off the board of somebody ahead, and the first full board ends the game. */
export type Rule = 'classic' | 'six' | 'knock';

export interface GameConfig {
  rule: Rule;
  playerCount: number;
  foldCount: number;
  playerNames: string[];
}
