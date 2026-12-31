/** `duel`: two players at the same time. `cards`: the same, but with cards instead of numbers to look for. `clock`: one after the other against the time. */
export type Rule = 'duel' | 'cards' | 'clock';

export interface GameConfig {
  rule: Rule;
  /** How long each player looks, against the clock. */
  seconds: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MAX_PLAYERS = 6;
export const SECONDS = [30, 45, 60] as const;
/** What a wrong number costs against the clock. */
export const PENALTY = 3;

export const defaultConfig = (): GameConfig => ({ rule: 'duel', seconds: 45, names: ['', ''] });
