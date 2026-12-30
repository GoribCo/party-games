export type GameStatus = 'home' | 'setup' | 'playing' | 'results';

export interface Vec {
  x: number;
  y: number;
}

export interface Player {
  id: string;
  /** Empty for a player without a name of their own, who is then called by the colour of the cap. */
  name: string;
  colorIndex: number;
  hits: number;
  flicks: number;
}

export interface Cap {
  pos: Vec;
  vel: Vec;
  moving: boolean;
}

/** `moving`: the circle slides from side to side. `bump`: caps stay where they stop, and score if they are still in the circle a turn later. */
export type Rule = 'classic' | 'moving' | 'bump';

export interface GameState {
  status: GameStatus;
  players: Player[];
  /** Index of the player whose turn it is. */
  active: number;
  /** One per player. */
  caps: Cap[];
  /** Set while the result of the last flick is shown, null otherwise. */
  lastResult: 'hit' | 'miss' | 'stays' | null;
  rule: Rule;
  /** Whose caps lie on the table after a flick, in the bump game. */
  onTable: boolean[];
  /** The cap of the player whose turn begins was still in the circle. */
  stillIn: boolean;
  /** Seconds the circle has been moving. */
  clock: number;
  /** Counts caps knocking into each other, for the sound. */
  bumps: number;
  targetScore: number;
}

export interface GameConfig {
  rule: Rule;
  /** One name per player; its length is the player count. */
  playerNames: string[];
  targetScore: number;
}
