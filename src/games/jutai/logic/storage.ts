import type { GameConfig } from './engine';

const KEY = 'jutai:v1';

/** Every way to play has its own best score; the classic minute keeps the name it always had. */
const slot = ({ rule, seconds }: GameConfig) => (rule === 'classic' && seconds === 60 ? 'bestScore' : `best-${rule}-${seconds}`);

function load(): Record<string, unknown> {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown> | null) ?? {};
  } catch {
    return {};
  }
}

export function loadBest(config: GameConfig): number {
  const best = load()[slot(config)];
  return typeof best === 'number' && Number.isFinite(best) ? best : 0;
}

/** Saves the score if it beats the best, and says whether it did. */
export function saveScore(config: GameConfig, score: number): boolean {
  if (score <= loadBest(config)) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...load(), [slot(config)]: score }));
  } catch {
    // storage unavailable (private mode etc.): the score just won't persist
  }
  return true;
}
