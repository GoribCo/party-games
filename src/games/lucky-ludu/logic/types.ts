import type { DiceFace } from '../../shared/rollDice';

export type GameStatus = 'home' | 'setup' | 'playing' | 'results';

export type { DiceFace };

/** What the die or the card shows: 1 to 6, or 0 to 9. */
export type Drawn = number;

export interface Slot {
  value: Drawn;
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
  | { kind: 'filled'; roll: Drawn }
  | { kind: 'taken'; roll: Drawn; next: number }
  | { kind: 'again' }
  | { kind: 'draws'; n: number }
  | { kind: 'under'; roll: Drawn }
  | { kind: 'tens'; roll: Drawn }
  | { kind: 'more'; roll: Drawn; placed: boolean; left: number }
  | { kind: 'cardEnd'; roll: Drawn; placed: boolean; next: number }
  | { kind: 'knocked'; roll: Drawn; victim: number; next: number }
  | { kind: 'complete'; player: number; next: number };

export interface GameState {
  status: GameStatus;
  players: Player[];
  activePlayerIndex: number;
  turnNumber: number;
  rankings: PlayerRanking[];
  /** Latest dice value rolled, null at the start of a turn. */
  lastRoll: Drawn | null;
  /** True when `lastRoll` is a card and not a die. */
  isCard: boolean;
  /** Cards the player may still draw in this turn, after the die said how many. */
  draws: number;
  /** Human-readable feedback for the most recent action. */
  message: Message | null;
  /** Whether the dice is currently animating. */
  rolling: boolean;
  /** The number of folds configured for this game. */
  foldCount: number;
  rule: Rule;
}

/** `six`: a six always rolls again. `knock`: a number you have already covered knocks a pawn off the board of somebody ahead, and the first full board ends the game. */
export type DiceRule = 'classic' | 'six' | 'knock';
/**
 * With number cards, 0 to 9. The first full board ends the game.
 * `draw`: a die says how many cards you draw. `chain`: under each number you cover is your next card. `own`: like `draw`, for a number of your own.
 * `same`: like `own`, but everybody has the same number. `ten`: numbers 1 to 9; a card covers the number that makes ten with it, and then you draw again.
 */
export type CardRule = 'draw' | 'chain' | 'own' | 'same' | 'ten';
export type Rule = DiceRule | CardRule;

export interface GameConfig {
  rule: Rule;
  playerCount: number;
  foldCount: number;
  playerNames: string[];
}
