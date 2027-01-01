/** `kites`: everybody colors the same kites. `present`: two color one sheet from both ends. `box`: only dice that land in the box count. The others: everybody fills a sheet of their own. */
export type Rule = 'kites' | 'caterpillars' | 'lines' | 'trees' | 'circles' | 'candies' | 'box' | 'present';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const maxPlayers = (rule: Rule) => (rule === 'present' ? 2 : 4);
export const defaultConfig = (): GameConfig => ({ rule: 'kites', names: ['', ''] });
