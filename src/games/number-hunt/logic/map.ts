import { shuffle } from '@/games/shared/logic/shuffle';

/** A number somewhere on the map. */
export interface Spot {
  n: number;
  /** The middle of the number, from 0 to 1 over the width and height of the map. */
  x: number;
  y: number;
  /** How far it is tilted, in degrees. */
  tilt: number;
}

const COLS = 6;

/** The numbers from 1 to `count` all over the map, in no order and never on top of each other. */
export function scatter(count: number, random: () => number = Math.random): Spot[] {
  const rows = Math.ceil(count / COLS);
  const places = shuffle(
    Array.from({ length: rows * COLS }, (_, i) => i),
    random
  ).slice(0, count);
  const jitter = () => (random() - 0.5) * 0.45;
  return places.map((place, i) => ({
    n: i + 1,
    x: ((place % COLS) + 0.5 + jitter() * 0.8) / COLS,
    y: (Math.floor(place / COLS) + 0.5 + jitter()) / rows,
    tilt: Math.round((random() - 0.5) * 40),
  }));
}
