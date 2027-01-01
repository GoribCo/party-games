export type Player = 0 | 1;

/**
 * A place on one half of the sheet. `along` runs along the fold from 0 to 1, `away` is how far from the fold, from 0 to
 * DEPTH. Folding the sheet puts a place on the same place of the other half.
 */
export interface Place {
  along: number;
  away: number;
}

export interface Man extends Place {
  out: boolean;
}

export interface Drop extends Place {
  player: Player;
}

export interface GameConfig {
  /** How many men each player has. */
  men: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  men: [Man[], Man[]];
  drops: Drop[];
  /** Who dropped the first ink. The other player always gets as many drops. */
  first: Player;
  turn: Player;
  /** The men the last drop put out: of the other player, and of the player's own. */
  last: { player: Player; hits: number; own: number } | null;
  over: boolean;
}

export const MEN = [3, 5] as const;
export const DEPTH = 0.6;
export const INK = 0.032;
/** The body of a man, for a hit. */
export const BODY = 0.032;
/** After this many drops each, whoever has more men left wins. */
export const MOST_DROPS = 12;

export const defaultConfig = (): GameConfig => ({ men: 3, names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

const EDGE = 0.09;
const APART = 0.17;
/** No man stands where his mirror image would be on top of another, or nobody could hit him without a loss. */
const MIRROR_APART = 0.12;
const distance = (a: Place, b: Place) => Math.hypot(a.along - b.along, a.away - b.away);

function placeMen(count: number, random: () => number): Game['men'] {
  for (;;) {
    const men: Game['men'] = [[], []];
    for (let tries = 0; tries < 400 && men[1].length < count; tries++) {
      const player = men[0].length <= men[1].length ? 0 : 1;
      const man = { along: EDGE + random() * (1 - 2 * EDGE), away: EDGE + random() * (DEPTH - 2 * EDGE), out: false };
      if (
        men[player].every((m) => distance(m, man) > APART) &&
        men[other(player)].every((m) => distance(m, man) > MIRROR_APART)
      )
        men[player].push(man);
    }
    if (men[1].length === count) return men;
  }
}

export function newGame({ men }: Pick<GameConfig, 'men'>, first: Player = 0, random: () => number = Math.random): Game {
  return { men: placeMen(men, random), drops: [], first, turn: first, last: null, over: false };
}

export const menLeft = (game: Game, player: Player) => game.men[player].filter((m) => !m.out).length;

/** Drops ink on the player's own half and folds the sheet: every man on either half under the ink is out. */
export function dropInk(game: Game, place: Place): Game {
  if (game.over || !(place.along >= 0 && place.along <= 1 && place.away >= 0 && place.away <= DEPTH)) return game;
  const player = game.turn;
  const under = (m: Man) => !m.out && distance(m, place) < INK + BODY;
  const men = game.men.map((half) => half.map((m) => (under(m) ? { ...m, out: true } : m))) as Game['men'];
  const next: Game = {
    ...game,
    men,
    drops: [...game.drops, { ...place, player }],
    turn: other(player),
    last: { player, hits: game.men[other(player)].filter(under).length, own: game.men[player].filter(under).length },
  };
  // the game stops only after the same number of drops for both
  const even = next.turn === game.first;
  const cleared = menLeft(next, 0) === 0 || menLeft(next, 1) === 0;
  return { ...next, over: even && (cleared || next.drops.length === 2 * MOST_DROPS) };
}

/** Null while the game goes on and after a draw. */
export function winner(game: Game): Player | null {
  const [a, b] = [menLeft(game, 0), menLeft(game, 1)];
  return !game.over || a === b ? null : a > b ? 0 : 1;
}
