import { describe, expect, it } from 'vitest';
import { OOPS_POINTS, ROUND_MS, SWING_MS, accuracy, ranking, startRound, tap, tick, verdict, windowAt } from './engine';

const rng = () => 0.5;
// Start at t=0; first spit is scheduled at 1500 with rng 0.5.
const spitting = () => tick(startRound(0, rng), 1500, rng);

describe('engine', () => {
  it('starts a spit when due', () => {
    const r = spitting();
    expect(r.spit).not.toBeNull();
    expect(r.stats.spits).toBe(1);
    expect(r.event?.type).toBe('spit');
  });

  it('counts a tap inside the window as a hit with a score', () => {
    const r = tap(spitting(), 1500 + 300, rng);
    expect(r.spit).toBeNull();
    expect(r.stats).toMatchObject({ hits: 1, bestReaction: 300 });
    expect(r.stats.score).toBeGreaterThan(100);
    expect(r.event?.type).toBe('hit');
  });

  it('counts a spit with no tap as escaped', () => {
    const r = tick(spitting(), 1500 + windowAt(0) + 1, rng);
    expect(r.spit).toBeNull();
    expect(r.stats.escaped).toBe(1);
    expect(r.event?.type).toBe('escaped');
  });

  it('gives nothing for a tap when nobody is spitting, and the sandal has to come back first', () => {
    const early = tap(startRound(0, rng), 1400, rng);
    expect(early.stats.hits).toBe(0);
    expect(early.event?.type).toBe('early');
    const r = tick(early, 1500, rng);
    expect(tap(r, 1400 + SWING_MS - 1, rng)).toBe(r);
    expect(tap(r, 1400 + SWING_MS, rng).stats.hits).toBe(1);
    const done = tap(spitting(), 1500 + 100, rng);
    expect(tap(done, 1500 + 200, rng)).toBe(done);
  });

  it('takes points for slapping somebody who only talks, never below zero', () => {
    const low = () => 0.2;
    const talking = (score: number) => {
      const r = startRound(0, low, 'trick');
      return tick({ ...r, stats: { ...r.stats, score } }, 1500, low);
    };
    expect(talking(0).spit?.innocent).toBe(true);
    expect(talking(0).stats.spits).toBe(0);
    expect(tap(talking(250), 1600, low).stats).toMatchObject({ oops: 1, hits: 0, score: 250 - OOPS_POINTS });
    expect(tap(talking(0), 1600, low).stats.score).toBe(0);
    expect(tick(talking(250), 1500 + ROUND_MS / 2, low).stats).toMatchObject({ escaped: 0, score: 250 });
  });

  it('ends a short round on time, and ranks players with ties', () => {
    const r = startRound(0, rng, 'classic', 30_000);
    expect(tick({ ...r, nextSpitAt: Infinity }, 29_999, rng).over).toBe(false);
    expect(tick({ ...r, nextSpitAt: Infinity }, 30_000, rng).over).toBe(true);
    const got = (score: number) => ({ ...r.stats, score });
    expect(ranking([got(5), got(9), got(9)]).map((x) => [x.player, x.place])).toEqual([
      [1, 1],
      [2, 1],
      [0, 3],
    ]);
  });

  it('never overlaps spits', () => {
    const r = spitting();
    expect(tick(r, 1600, rng)).toBe(r); // still spitting: nothing new starts
  });

  it('keeps hits + escaped equal to spits and ends the round', () => {
    let r = startRound(0, rng);
    for (let t = 0; t <= ROUND_MS + 2000; t += 50) {
      r = tick(r, t, rng);
      if (r.spit && t % 200 === 0) r = tap(r, t, rng);
    }
    expect(r.over).toBe(true);
    expect(r.stats.hits + r.stats.escaped).toBe(r.stats.spits);
    expect(r.stats.spits).toBeGreaterThan(10);
  });

  it('computes accuracy and verdict', () => {
    const s = { spits: 10, hits: 9, escaped: 1, oops: 0, score: 0, bestReaction: null };
    expect(accuracy(s)).toBe(90);
    expect(verdict(s)).toBe('master');
    expect(verdict({ ...s, hits: 1 })).toBe('slow');
  });
});
