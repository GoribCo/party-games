/** `kites`: everybody colors the same kites. `caterpillars` and `lines`: everybody fills a board of their own. */
export type Rule = 'kites' | 'caterpillars' | 'lines';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MAX_PLAYERS = 4;
export const defaultConfig = (): GameConfig => ({ rule: 'kites', names: ['', ''] });
