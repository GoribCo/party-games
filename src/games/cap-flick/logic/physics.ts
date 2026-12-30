import type { Cap } from './types';
import { BOARD_H, BOARD_W, CAP_R, DT, FRICTION, STOP_V, WALL_DAMP } from './constants';

/** Advance one step: constant friction (FR-12), damped bounce off the board edges (FR-13). */
export function step(cap: Cap, dt: number): Cap {
  if (!cap.moving) return cap;
  const speed = Math.hypot(cap.vel.x, cap.vel.y);
  const next = speed - FRICTION * dt;
  if (next < STOP_V) return { ...cap, vel: { x: 0, y: 0 }, moving: false };

  const k = next / speed;
  let vx = cap.vel.x * k;
  let vy = cap.vel.y * k;
  let x = cap.pos.x + vx * dt;
  let y = cap.pos.y + vy * dt;

  if (x < CAP_R) [x, vx] = [CAP_R, -vx * WALL_DAMP];
  else if (x > BOARD_W - CAP_R) [x, vx] = [BOARD_W - CAP_R, -vx * WALL_DAMP];
  if (y < CAP_R) [y, vy] = [CAP_R, -vy * WALL_DAMP];
  else if (y > BOARD_H - CAP_R) [y, vy] = [BOARD_H - CAP_R, -vy * WALL_DAMP];

  return { pos: { x, y }, vel: { x: vx, y: vy }, moving: true };
}

/** Run fixed steps until the cap stops. onStep sees every intermediate cap. */
export function simulate(cap: Cap, onStep?: (c: Cap) => void): Cap {
  let c = cap;
  for (let i = 0; c.moving && i < 100_000; i++) {
    c = step(c, DT);
    onStep?.(c);
  }
  return c;
}

/** How much speed two caps keep when they knock into each other. */
const BOUNCE = 0.9;
const inBoard = (n: number, size: number) => Math.min(size - CAP_R, Math.max(CAP_R, n));

/** One step for all caps. Those in play knock into each other like equal coins. */
export function stepAll(all: Cap[], inPlay: boolean[], dt: number): { caps: Cap[]; bumps: number } {
  const caps = all.map((c) => step(c, dt));
  let bumps = 0;
  for (let i = 0; i < caps.length; i++) {
    for (let j = i + 1; j < caps.length; j++) {
      const [a, b] = [caps[i], caps[j]];
      if (!inPlay[i] || !inPlay[j] || (!a.moving && !b.moving)) continue;
      const dx = b.pos.x - a.pos.x;
      const dy = b.pos.y - a.pos.y;
      const d = Math.hypot(dx, dy);
      if (d >= 2 * CAP_R) continue;
      const [nx, ny] = d > 0 ? [dx / d, dy / d] : [1, 0];
      const apart = (2 * CAP_R - d) / 2;
      const closing = (a.vel.x - b.vel.x) * nx + (a.vel.y - b.vel.y) * ny;
      const push = closing > 0 ? (closing * (1 + BOUNCE)) / 2 : 0;
      if (push > 0) bumps++;
      const moved = (c: Cap, side: 1 | -1): Cap => ({
        pos: { x: inBoard(c.pos.x + side * nx * apart, BOARD_W), y: inBoard(c.pos.y + side * ny * apart, BOARD_H) },
        vel: { x: c.vel.x + side * nx * push, y: c.vel.y + side * ny * push },
        moving: c.moving || push > 0,
      });
      caps[i] = moved(a, -1);
      caps[j] = moved(b, 1);
    }
  }
  return { caps, bumps };
}
