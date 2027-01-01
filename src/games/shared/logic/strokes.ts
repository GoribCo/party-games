/** A place on a drawing. */
export interface Point {
  x: number;
  y: number;
}

/** The points of a line as an SVG path. A single point becomes a dot. */
export const pathOf = (points: Point[]) =>
  points.length === 0
    ? ''
    : `M${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}${points.length === 1 ? 'h.01' : ''}`;

/** Where the finger is, on a drawing of `size` by `size` that fills a square element. */
export function pointOf(e: { clientX: number; clientY: number; currentTarget: Element }, size: number): Point {
  const box = e.currentTarget.getBoundingClientRect();
  const on = (v: number) => Math.min(size, Math.max(0, v * size));
  return { x: on((e.clientX - box.left) / box.width), y: on((e.clientY - box.top) / box.height) };
}

/** How far a place is from the straight line between `a` and `b`. */
export function toSegment(p: Point, a: Point, b: Point): number {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}

const side = (a: Point, b: Point, p: Point) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);

/** How close two straight lines come to each other; 0 when they cross. */
export function between(a: Point, b: Point, c: Point, d: Point): number {
  if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0) return 0;
  return Math.min(toSegment(a, c, d), toSegment(b, c, d), toSegment(c, a, b), toSegment(d, a, b));
}
