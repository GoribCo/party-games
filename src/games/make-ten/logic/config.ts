/** `turns`: one after the other on the same board. `clock`: everybody alone, a minute each. */
export type Rule = 'turns' | 'clock';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const SECONDS = 60;
export const minPlayers = ({ rule }: GameConfig) => (rule === 'clock' ? 1 : 2);
export const maxPlayers = ({ rule }: GameConfig) => (rule === 'clock' ? 6 : 4);
export const defaultConfig = (): GameConfig => ({ rule: 'turns', names: ['', ''] });
