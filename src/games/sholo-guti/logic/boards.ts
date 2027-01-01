export type BoardName = 'sixteen' | 'ten';

export interface Board {
  /** Where the places are: columns 0 to 4 and rows from the top. */
  places: readonly (readonly [x: number, y: number])[];
  /** The places next to each place along a line. */
  steps: readonly (readonly number[])[];
  /** Jumps from each place: the place jumped over, and the one behind it. */
  jumps: readonly (readonly (readonly [over: number, to: number])[])[];
  /** Every line once, for drawing. */
  lines: readonly (readonly [number, number])[];
  /** Whose piece stands where at the beginning: player 1 at the bottom, player 2 at the top. */
  start: (0 | 1 | null)[];
  rows: number;
}

/** A square of 5 by 5 places; where the sum is even, diagonals cross. With `wings`, a triangle of six more places at the top and the bottom. */
function build(wings: boolean): Board {
  const top = wings ? 2 : 0;
  const rows = 5 + 2 * top;
  const places: [number, number][] = [];
  /** How many rows a row lies outside the square. */
  const outside = (y: number) => Math.max(0, top - y, y - top - 4);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < 5; x++) {
      const out = outside(y);
      // the triangle starts at the middle of the edge, and is one place wider on each side with every row
      if (out === 0 || x === 2 || Math.abs(x - 2) === out) places.push([x, y]);
    }
  const at = (x: number, y: number) => places.findIndex(([a, b]) => a === x && b === y);
  const inSquare = (y: number) => outside(y) === 0;
  const joined = (a: number, b: number) => {
    const [[x1, y1], [x2, y2]] = [places[a], places[b]];
    const [dx, dy] = [Math.abs(x1 - x2), Math.abs(y1 - y2)];
    if (inSquare(y1) && inSquare(y2)) return Math.max(dx, dy) === 1 && (dx + dy === 1 || (x1 + y1 - top) % 2 === 0);
    // along an edge of the triangle the places lie one or two columns apart
    if (dy === 0) return dx === (y1 === 0 || y1 === rows - 1 ? 2 : 1);
    return (
      dy === 1 &&
      dx <= 1 &&
      (dx === 0 ? x1 === 2 : Math.abs(x1 - 2) === outside(y1) && Math.abs(x2 - 2) === outside(y2))
    );
  };
  const all = places.map((_, i) => i);
  const steps = all.map((a) => all.filter((b) => b !== a && joined(a, b)));
  const jumps = all.map((a) =>
    steps[a].flatMap((over) => {
      const to = at(2 * places[over][0] - places[a][0], 2 * places[over][1] - places[a][1]);
      return to >= 0 && steps[over].includes(to) ? [[over, to] as const] : [];
    })
  );
  // the middle row is empty
  const start = places.map(([, y]) => (y === top + 2 ? null : y < top + 2 ? 1 : 0));
  return {
    places,
    steps,
    jumps,
    lines: all.flatMap((a) => steps[a].filter((b) => b > a).map((b) => [a, b] as const)),
    start,
    rows,
  };
}

/** `sixteen`: Sholo Guti. `ten`: the square alone. With twelve each and one free place, as some play it, whoever starts nearly always loses. */
export const BOARDS: Record<BoardName, Board> = { sixteen: build(true), ten: build(false) };
