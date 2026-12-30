// Pure, timestamp-driven round logic. No React, no timers: callers pass `now` (ms).

export const ROUND_MS = 60_000;
export const ROUND_SECONDS = [30, 60] as const;
export const MAX_PLAYERS = 6;
/** After any swing the sandal needs this long to come back, so tapping without looking does not help. */
export const SWING_MS = 400;
export const OOPS_POINTS = 100;

/** In `trick`, some people only talk out of the side, and slapping them costs points. */
export type Rule = 'classic' | 'trick';

export interface GameConfig {
  /** One per player; empty for a player who typed none. */
  playerNames: string[];
  rule: Rule;
  seconds: number;
}

export const defaultConfig = (): GameConfig => ({ playerNames: [''], rule: 'classic', seconds: 60 });
export const WINDOW_START_MS = 1200;
export const WINDOW_END_MS = 600;

export const SPITTERS = ['driver', 'passenger'] as const;
export type Spitter = (typeof SPITTERS)[number];

export interface Stats {
  spits: number;
  hits: number;
  escaped: number;
  /** Innocent people slapped. */
  oops: number;
  score: number;
  bestReaction: number | null; // ms
}

export interface Spit {
  spitter: Spitter;
  startedAt: number;
  windowMs: number;
  /** Only talking, not spitting. */
  innocent: boolean;
}

export interface GameEvent {
  id: number; // increments per event so the UI can react once to each
  type: 'spit' | 'hit' | 'escaped' | 'talk' | 'talked' | 'oops' | 'early';
  spitter: Spitter;
}

export interface Round {
  rule: Rule;
  lengthMs: number;
  /** When the sandal can swing again. */
  readyAt: number;
  startedAt: number;
  nextSpitAt: number;
  spit: Spit | null;
  stats: Stats;
  over: boolean;
  event: GameEvent | null;
}

export type Rng = () => number;

const progress = (r: Round, now: number) => Math.min(1, Math.max(0, (now - r.startedAt) / r.lengthMs));

export const windowAt = (p: number) => WINDOW_START_MS - (WINDOW_START_MS - WINDOW_END_MS) * p;

// Gap before the next spit shrinks from ~2s to ~0.8s (randomised), so spits get more frequent.
const gapAt = (p: number, rng: Rng) => (2000 - 1200 * p) * (0.6 + 0.8 * rng());

export function startRound(now: number, rng: Rng = Math.random, rule: Rule = 'classic', lengthMs = ROUND_MS): Round {
  return {
    rule,
    lengthMs,
    readyAt: now,
    startedAt: now,
    nextSpitAt: now + 1000 + 1000 * rng(),
    spit: null,
    stats: { spits: 0, hits: 0, escaped: 0, oops: 0, score: 0, bestReaction: null },
    over: false,
    event: null,
  };
}

const emit = (r: Round, type: GameEvent['type'], spitter: Spitter): GameEvent => ({
  id: (r.event?.id ?? 0) + 1,
  type,
  spitter,
});

export function tick(r: Round, now: number, rng: Rng = Math.random): Round {
  if (r.over) return r;
  const elapsed = now - r.startedAt;
  const p = progress(r, now);

  if (r.spit && now - r.spit.startedAt > r.spit.windowMs) {
    const next: Round = {
      ...r,
      spit: null,
      nextSpitAt: now + gapAt(p, rng),
      stats: r.spit.innocent ? r.stats : { ...r.stats, escaped: r.stats.escaped + 1 },
      event: emit(r, r.spit.innocent ? 'talked' : 'escaped', r.spit.spitter),
    };
    return elapsed >= r.lengthMs ? { ...next, over: true } : next;
  }
  if (elapsed >= r.lengthMs) {
    // Spits are never started if their window would cross the end, so only a late tick lands here.
    return r.spit ? r : { ...r, over: true };
  }
  const windowMs = windowAt(p);
  if (!r.spit && now >= r.nextSpitAt && elapsed + windowMs <= r.lengthMs) {
    const spitter = SPITTERS[Math.floor(rng() * SPITTERS.length)];
    const innocent = r.rule === 'trick' && rng() < 0.35;
    return {
      ...r,
      spit: { spitter, startedAt: now, windowMs, innocent },
      stats: innocent ? r.stats : { ...r.stats, spits: r.stats.spits + 1 },
      event: emit(r, innocent ? 'talk' : 'spit', spitter),
    };
  }
  // No room left for another spit: end the round once the clock runs out (handled above).
  return r;
}

export function tap(r: Round, now: number, rng: Rng = Math.random): Round {
  if (r.over || now < r.readyAt) return r; // ignored
  const readyAt = now + SWING_MS;
  if (!r.spit || now - r.spit.startedAt > r.spit.windowMs) return { ...r, readyAt, event: emit(r, 'early', 'driver') };
  if (r.spit.innocent) {
    return {
      ...r,
      readyAt,
      spit: null,
      nextSpitAt: now + gapAt(progress(r, now), rng),
      stats: { ...r.stats, oops: r.stats.oops + 1, score: Math.max(0, r.stats.score - OOPS_POINTS) },
      event: emit(r, 'oops', r.spit.spitter),
    };
  }
  const reaction = now - r.spit.startedAt;
  const points = 100 + Math.round(100 * (1 - reaction / r.spit.windowMs));
  const { stats } = r;
  return {
    ...r,
    readyAt,
    spit: null,
    nextSpitAt: now + gapAt(progress(r, now), rng),
    stats: {
      ...stats,
      hits: stats.hits + 1,
      score: stats.score + points,
      bestReaction: stats.bestReaction === null ? reaction : Math.min(stats.bestReaction, reaction),
    },
    event: emit(r, 'hit', r.spit.spitter),
  };
}

export const accuracy = (s: Stats) => (s.spits ? Math.round((s.hits / s.spits) * 100) : 0);

/** How the round went; the words for it are in texts.ts. */
export function verdict(s: Stats) {
  const a = accuracy(s);
  if (!s.spits) return 'quiet';
  if (a >= 90) return 'master';
  if (a >= 70) return 'sniper';
  if (a >= 50) return 'decent';
  if (a >= 30) return 'sleepy';
  return 'slow';
}

export interface Result {
  player: number;
  stats: Stats;
  place: number;
}

/** Best score first; equal scores share a place. */
export const ranking = (all: Stats[]): Result[] =>
  all
    .map((stats, player) => ({ player, stats, place: 1 + all.filter((o) => o.score > stats.score).length }))
    .sort((a, b) => a.place - b.place);
