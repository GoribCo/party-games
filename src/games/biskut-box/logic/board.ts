// Geometry of the board. A line is a number: all horizontal lines first, row by row, then all
// vertical lines, row by row. Boxes are numbered row by row. Positions are in box widths.
import type { BoardSize } from './types';

const isTriangles = (size: BoardSize) => size.shape === 'triangles';
/** Slanting lines between two rows of dots on a board of triangles. They go left to right in a zigzag. */
const slants = (size: BoardSize) => 2 * size.cols + 1;

export const boxCount = (size: BoardSize) => size.rows * size.cols * (isTriangles(size) ? 2 : 1);
export const lineCount = (size: BoardSize) => {
  const { rows, cols } = size;
  return (rows + 1) * cols + rows * (isTriangles(size) ? slants(size) : cols + 1);
};

/** The line from dot (row, col) to the dot on its right. */
export const horizontal = ({ cols }: BoardSize, row: number, col: number) => row * cols + col;

/** The line from dot (row, col) to the dot below it; on a board of triangles, slanting line `col` below that row. */
export const vertical = (size: BoardSize, row: number, col: number) =>
  (size.rows + 1) * size.cols + row * (isTriangles(size) ? slants(size) : size.cols + 1) + col;

/** Where a line starts, and whether it runs across or down from there. */
export function linePlace(size: BoardSize, line: number): { row: number; col: number; across: boolean } {
  const across = line < (size.rows + 1) * size.cols;
  const i = across ? line : line - (size.rows + 1) * size.cols;
  const perRow = across ? size.cols : isTriangles(size) ? slants(size) : size.cols + 1;
  return { row: Math.floor(i / perRow), col: i % perRow, across };
}

export type Point = [x: number, y: number];

/** The height of a triangle with sides of 1. */
const TRIANGLE = Math.sqrt(3) / 2;

/** Every second row of dots is half a step to the right on a board of triangles. */
const dotAt = (size: BoardSize, row: number, col: number): Point => (isTriangles(size) ? [col + (row % 2) / 2, row * TRIANGLE] : [col, row]);

/** Dot `i` of the zigzag between two rows, from left to right. */
const zigzag = (size: BoardSize, row: number, i: number): Point => dotAt(size, i % 2 === row % 2 ? row : row + 1, Math.floor(i / 2));

export const dots = (size: BoardSize): Point[] =>
  Array.from({ length: (size.rows + 1) * (size.cols + 1) }, (_, i) => dotAt(size, Math.floor(i / (size.cols + 1)), i % (size.cols + 1)));

/** Both ends of a line. */
export function lineEnds(size: BoardSize, line: number): [Point, Point] {
  const { row, col, across } = linePlace(size, line);
  if (across) return [dotAt(size, row, col), dotAt(size, row, col + 1)];
  return isTriangles(size) ? [zigzag(size, row, col), zigzag(size, row, col + 1)] : [dotAt(size, row, col), dotAt(size, row + 1, col)];
}

/** The middle of a box. */
export function boxCentre(size: BoardSize, box: number): Point {
  const perRow = boxCount(size) / size.rows;
  const row = Math.floor(box / perRow);
  const col = box % perRow;
  if (!isTriangles(size)) return [col + 0.5, row + 0.5];
  const corners = [0, 1, 2].map((i) => zigzag(size, row, col + i));
  return [corners.reduce((sum, [x]) => sum + x, 0) / 3, corners.reduce((sum, [, y]) => sum + y, 0) / 3];
}

/** Width and height of the whole board. */
export const extent = (size: BoardSize): Point => (isTriangles(size) ? [size.cols + 0.5, size.rows * TRIANGLE] : [size.cols, size.rows]);

/** The lines around a box. Four for a square: top, bottom, left, right. Three for a triangle: the flat one, left, right. */
export function linesOfBox(size: BoardSize, box: number): number[] {
  if (isTriangles(size)) {
    const row = Math.floor(box / (2 * size.cols));
    const i = box % (2 * size.cols);
    // the flat side is above or below, in turn
    return [horizontal(size, i % 2 === row % 2 ? row : row + 1, Math.floor(i / 2)), vertical(size, row, i), vertical(size, row, i + 1)];
  }
  const row = Math.floor(box / size.cols);
  const col = box % size.cols;
  return [
    horizontal(size, row, col),
    horizontal(size, row + 1, col),
    vertical(size, row, col),
    vertical(size, row, col + 1),
  ];
}

/** The one or two boxes a line touches. */
export function boxesOfLine(size: BoardSize, line: number): number[] {
  const { rows, cols } = size;
  const { row, col, across } = linePlace(size, line);
  const boxes: number[] = [];
  if (isTriangles(size)) {
    const at = (r: number, i: number) => r * 2 * cols + i;
    if (across) {
      if (row > 0) boxes.push(at(row - 1, 2 * col + (row % 2)));
      if (row < rows) boxes.push(at(row, 2 * col + (row % 2)));
    } else {
      if (col > 0) boxes.push(at(row, col - 1));
      if (col < 2 * cols) boxes.push(at(row, col));
    }
  } else if (across) {
    if (row > 0) boxes.push((row - 1) * cols + col);
    if (row < rows) boxes.push(row * cols + col);
  } else {
    if (col > 0) boxes.push(row * cols + col - 1);
    if (col < cols) boxes.push(row * cols + col);
  }
  return boxes;
}

/** Furthest a tap may be from a line, and how much closer it must be than to the next open line. */
const REACH = 0.6;
const CLEAR = 0.1;

/**
 * The open line a tap at (x, y) means, or null when it is unclear: near a dot, or in the middle of
 * a box with several open sides. Distance is measured so each line owns the diamond around it.
 */
export function lineAt(size: BoardSize, lines: readonly (number | null)[], x: number, y: number): number | null {
  let best = Infinity;
  let second = Infinity;
  let found: number | null = null;
  lines.forEach((owner, line) => {
    if (owner !== null) return;
    const [[ax, ay], [bx, by]] = lineEnds(size, line);
    // how far along the line, counted from its middle, and how far beside it; every line is 1 long
    const along = (x - (ax + bx) / 2) * (bx - ax) + (y - (ay + by) / 2) * (by - ay);
    const beside = (x - ax) * (by - ay) - (y - ay) * (bx - ax);
    const d = Math.abs(along) + Math.abs(beside);
    if (d < best) [second, best, found] = [best, d, line];
    else if (d < second) second = d;
  });
  return best <= REACH && second - best >= CLEAR ? found : null;
}
