// Best effort: with storage blocked (private mode etc.) the game still works, it just forgets.
import type { Game, GameConfig, Seat } from './types';
import { BOARD_SIZES, boardOf, MAX_PLAYERS, MIN_PLAYERS, SIZES_OF } from './constants';
import { boxCount, lineCount } from './board';

const CONFIG = 'biskut-box:config';
const SAVED = 'biskut-box:game';

export interface SavedGame {
  config: GameConfig;
  game: Game;
}

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable
  }
}

const isSeat = (s: Seat | null) => typeof s?.name === 'string' && ['human', 'easy', 'normal'].includes(s.kind);

export function validConfig(value: unknown): GameConfig | null {
  const c = value as GameConfig | null;
  const ok =
    Array.isArray(c?.seats) &&
    c.seats.length >= MIN_PLAYERS &&
    c.seats.length <= MAX_PLAYERS &&
    c.seats.every(isSeat) &&
    Object.keys(BOARD_SIZES).includes(c.size);
  if (!ok) return null;
  // earlier versions wrote the English default name down; without it the name follows the language
  const own = (s: Seat, i: number) => s.name !== `${s.kind === 'human' ? 'Player' : 'Bot'} ${i + 1}`;
  // the boards of triangles, the way without cards and the die came later
  return {
    ...c,
    shape: Object.keys(SIZES_OF).includes(c.shape) ? c.shape : 'squares',
    cards: c.cards !== false,
    die: c.die === true,
    seats: c.seats.map((s, i) => (own(s, i) ? s : { ...s, name: '' })),
  };
}

/** Guards against data from an older version of the game. */
export function validSave(value: unknown): SavedGame | null {
  const s = value as SavedGame | null;
  const config = validConfig(s?.config);
  const g = s?.game;
  if (!config || !g) return null;
  const size = boardOf(config);
  const ok =
    g.rows === size.rows &&
    g.cols === size.cols &&
    (g.shape ?? 'squares') === config.shape &&
    (g.cards ?? true) === config.cards &&
    (g.die ?? false) === (config.cards && config.die) &&
    g.playerCount === config.seats.length &&
    ['draw', 'lines', 'toobig'].includes(g.phase) &&
    g.lines?.length === lineCount(size) &&
    g.boxes?.length === boxCount(size) &&
    [g.deck, g.turnLines, g.bestTurn].every(Array.isArray);
  return ok ? { config, game: { ...g, cards: config.cards, die: config.cards && config.die } } : null;
}

export const loadConfig = () => validConfig(read(CONFIG));
export const saveConfig = (config: GameConfig) => write(CONFIG, config);
export const loadGame = () => validSave(read(SAVED));
export const saveGame = (saved: SavedGame | null) => write(SAVED, saved);
