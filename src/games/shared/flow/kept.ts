// An unfinished game, one for each kind of game, kept in this browser so that closing the page does not lose it.

/** Raise this when a game's state changes its form: what older versions kept is then left alone. */
const VERSION = 1;
const keyOf = (slug: string) => `party-games:game:${slug}`;

export interface Kept<Config> {
  config: Config;
  /** How many times these people have played again. */
  round: number;
  /** Whatever the game handed to `useKept`. */
  state: unknown;
}

/** Null when there is nothing usable. */
export function readKept<Config>(saved: string | null): Kept<Config> | null {
  try {
    const { version, config, round, state } = JSON.parse(saved ?? '{}') ?? {};
    const ok = version === VERSION && Array.isArray(config?.names) && Number.isInteger(round) && state != null;
    return ok ? { config, round, state } : null;
  } catch {
    return null;
  }
}
export const writeKept = <Config>(kept: Kept<Config>) => JSON.stringify({ version: VERSION, ...kept });

export function loadKept<Config>(slug: string) {
  try {
    return readKept<Config>(localStorage.getItem(keyOf(slug)));
  } catch {
    return null;
  }
}

export function saveKept<Config>(slug: string, kept: Kept<Config> | null) {
  try {
    if (kept) localStorage.setItem(keyOf(slug), writeKept(kept));
    else localStorage.removeItem(keyOf(slug));
  } catch {} // storage is blocked or full: the game goes on, it is only not kept
}
