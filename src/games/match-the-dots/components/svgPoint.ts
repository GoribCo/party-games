import type { Point } from '@/games/shared/logic/strokes';

/** Where the finger is, in the units of the drawing. */
export function svgPoint(svg: SVGSVGElement, e: { clientX: number; clientY: number }): Point {
  const matrix = svg.getScreenCTM();
  return matrix ? new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse()) : { x: 0, y: 0 };
}
