export interface Point {
  x: number;
  y: number;
}

export const SIZE = 100;
const OUTER = 43.5;

/** The places of all fields, from the start on the outside to the goal in the middle, on a drawing of 100 by 100. */
export function spiral(goal: number): Point[] {
  return fit(
    [...wind(goal, goal > 30 ? 3 : 2, goal > 30 ? 15.5 : 17), { x: SIZE / 2, y: SIZE / 2 }],
    fieldRadius(goal) + 2
  );
}

/** Two paths that wind around each other into the same middle, each with a start and this many fields. The second is the first one turned round. */
export function twoSpirals(count: number): [Point[], Point[]] {
  const path = wind(count + 1, 1.25, 16.5);
  const both = fit([...path, ...path.map(({ x, y }) => ({ x: SIZE - x, y: SIZE - y }))], KEY_RADIUS + 2);
  return [both.slice(0, count + 1), both.slice(count + 1)];
}
export const KEY_RADIUS = 5;

/** Fields from the outside in, with the same distance between any two neighbors, on a spiral that gets narrower evenly. */
function wind(goal: number, turns: number, inner: number): Point[] {
  const STEPS = 4000;
  const at = (t: number): Point => {
    const angle = Math.PI * 0.75 + t * turns * 2 * Math.PI;
    const r = OUTER - t * (OUTER - inner);
    return { x: SIZE / 2 + r * Math.cos(angle), y: SIZE / 2 + r * Math.sin(angle) };
  };
  const line = Array.from({ length: STEPS + 1 }, (_, i) => at(i / STEPS));
  const along = [0];
  for (let i = 1; i <= STEPS; i++)
    along.push(along[i - 1] + Math.hypot(line[i].x - line[i - 1].x, line[i].y - line[i - 1].y));
  const step = along[STEPS] / (goal - 1);
  return Array.from(
    { length: goal },
    (_, n) =>
      line[
        Math.max(
          0,
          along.findIndex((a) => a >= n * step - 1e-6)
        )
      ]
  );
}

/** Moves and stretches the places so that they fill the drawing up to the margin. */
function fit(points: Point[], margin: number): Point[] {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  const [width, height] = [Math.max(...xs) - left, Math.max(...ys) - top];
  const scale = (SIZE - 2 * margin) / Math.max(width, height);
  return points.map(({ x, y }) => ({
    x: SIZE / 2 + (x - left - width / 2) * scale,
    y: SIZE / 2 + (y - top - height / 2) * scale,
  }));
}

/** How large a field can be drawn. */
export const fieldRadius = (goal: number) => (goal > 30 ? 4.3 : 5.6);
export const GOAL_RADIUS = 8.5;
