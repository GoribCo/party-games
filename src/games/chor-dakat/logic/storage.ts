// Best effort: with storage blocked (private mode etc.) the game still works, it just forgets.
import { PLAYERS, ROLES, ROUND_CHOICES, type Game, type GameConfig } from './engine';

const CONFIG = 'chor-dakat:config';
const SAVED = 'chor-dakat:game';
const MUTED = 'chor-dakat:muted';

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

export function validConfig(value: unknown): GameConfig | null {
  const c = value as GameConfig | null;
  const ok =
    Array.isArray(c?.seats) &&
    c.seats.length === PLAYERS &&
    c.seats.every((s) => typeof s?.name === 'string' && ['human', 'computer'].includes(s.kind)) &&
    (ROUND_CHOICES as readonly number[]).includes(c.rounds);
  return ok ? c : null;
}

/** Guards against data from an older version of the game. */
export function validSave(value: unknown): SavedGame | null {
  const s = value as SavedGame | null;
  const config = validConfig(s?.config);
  const g = s?.game;
  if (!config || !g) return null;
  const isPick = (c: unknown) => c === null || (Number.isInteger(c) && (c as number) >= 0 && (c as number) < PLAYERS);
  const ok =
    Number.isInteger(g.round) &&
    g.round >= 1 &&
    g.round <= config.rounds &&
    Array.isArray(g.chits) &&
    [...g.chits].sort().join() === [...ROLES].sort().join() &&
    Array.isArray(g.picks) &&
    g.picks.length === PLAYERS &&
    g.picks.every(isPick) &&
    isPick(g.guess) &&
    Array.isArray(g.history) &&
    g.history.length === g.round - (g.guess === null ? 1 : 0) &&
    g.history.every((r) => Array.isArray(r) && r.length === PLAYERS && r.every(Number.isFinite));
  return ok ? { config, game: g } : null;
}

export const loadConfig = () => validConfig(read(CONFIG));
export const saveConfig = (config: GameConfig) => write(CONFIG, config);
export const loadGame = () => validSave(read(SAVED));
export const saveGame = (saved: SavedGame | null) => write(SAVED, saved);
export const loadMuted = () => read(MUTED) === true;
export const saveMuted = (muted: boolean) => write(MUTED, muted);
