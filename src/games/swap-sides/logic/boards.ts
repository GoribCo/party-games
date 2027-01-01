export type BoardName =
  'line' | 'vee' | 'rows' | 'star' | 'circle' | 'corridor' | 'ladders' | 'hourglass' | 'rectangles' | 'letterA';
/** Index of a place on the board. */
export type Place = number;

export interface Board {
  /** Where each place is drawn, in steps from the top left. */
  places: readonly (readonly [x: number, y: number])[];
  /** Places joined by a line, in order. Pieces move along these. */
  lines: readonly (readonly Place[])[];
  /** Where the pieces of each player start. The other player has to get there. */
  homes: readonly [readonly Place[], readonly Place[]];
  /** Lines between places on this circle are drawn round. */
  ring?: { center: readonly [x: number, y: number]; radius: number };
}

// Sizes and lines are chosen by letting the computer play itself: every game ends, and either player can win.
// A line of 8, for example, is always won by whoever starts.
export const BOARDS: Record<BoardName, Board> = {
  line: {
    places: [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
      [5, 0],
      [6, 0],
    ],
    lines: [[0, 1, 2, 3, 4, 5, 6]],
    homes: [
      [0, 1, 2],
      [4, 5, 6],
    ],
  },
  vee: {
    places: [
      [0, 0],
      [0.9, 0.9],
      [1.8, 1.8],
      [2.7, 2.7],
      [3.6, 3.6],
      [4.5, 2.7],
      [5.4, 1.8],
      [6.3, 0.9],
      [7.2, 0],
    ],
    lines: [[0, 1, 2, 3, 4, 5, 6, 7, 8]],
    homes: [
      [0, 1, 2],
      [6, 7, 8],
    ],
  },
  // the outer columns are not joined: sliding up and down there would let a player block for ever
  rows: {
    places: [
      [0, 0],
      [1.4, 0],
      [2.8, 0],
      [4.2, 0],
      [0, 1.4],
      [1.4, 1.4],
      [2.8, 1.4],
      [4.2, 1.4],
      [0, 2.8],
      [1.4, 2.8],
      [2.8, 2.8],
      [4.2, 2.8],
    ],
    lines: [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
      [8, 9, 10, 11],
      [1, 5, 9],
      [2, 6, 10],
    ],
    homes: [
      [0, 4, 8],
      [3, 7, 11],
    ],
  },
  star: {
    places: [
      [0, 0],
      [2.6, 0],
      [5.2, 0],
      [0, 1.9],
      [1.3, 1.9],
      [3.9, 1.9],
      [5.2, 1.9],
      [0, 3.8],
      [5.2, 3.8],
    ],
    lines: [
      [0, 1, 2],
      [3, 4, 5, 6],
      [1, 4, 7],
      [1, 5, 8],
    ],
    homes: [
      [0, 3, 7],
      [2, 6, 8],
    ],
  },
  // going up and down through the middle of the circle would block for ever
  circle: {
    places: [
      [0, 0],
      [0, 1.7],
      [0, 3.4],
      [1.3, 1.7],
      [2.8, 0.2],
      [2.8, 1.7],
      [2.8, 3.2],
      [4.3, 1.7],
      [5.6, 0],
      [5.6, 1.7],
      [5.6, 3.4],
    ],
    lines: [
      [0, 1, 2],
      [1, 3, 5, 7, 9],
      [3, 4, 7],
      [3, 6, 7],
      [8, 9, 10],
    ],
    homes: [
      [0, 1, 2],
      [8, 9, 10],
    ],
    ring: { center: [2.8, 1.7], radius: 1.5 },
  },
  corridor: {
    places: [
      [0, 0],
      [0, 1.4],
      [0, 2.8],
      [1.4, 1.4],
      [2.8, 1.4],
      [4.2, 1.4],
      [5.6, 0],
      [5.6, 1.4],
      [5.6, 2.8],
      [2.1, 0.2],
      [3.5, 2.6],
    ],
    lines: [
      [0, 1, 2],
      [1, 3, 4, 5, 7],
      [3, 9, 4],
      [4, 10, 5],
      [6, 7, 8],
    ],
    homes: [
      [0, 1, 2],
      [6, 7, 8],
    ],
  },
  ladders: {
    places: [
      [0, 0],
      [0, 1.2],
      [0, 2.4],
      [0, 3.6],
      [1.3, 0],
      [1.3, 1.2],
      [1.3, 2.4],
      [1.3, 3.6],
      [2.9, 1.8],
      [4.5, 0],
      [4.5, 1.2],
      [4.5, 2.4],
      [4.5, 3.6],
      [5.8, 0],
      [5.8, 1.2],
      [5.8, 2.4],
      [5.8, 3.6],
    ],
    lines: [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
      [0, 4],
      [1, 5, 8, 11, 15],
      [2, 6, 8, 10, 14],
      [3, 7],
      [9, 10, 11, 12],
      [13, 14, 15, 16],
      [9, 13],
      [12, 16],
    ],
    homes: [
      [0, 1, 2, 3],
      [13, 14, 15, 16],
    ],
  },
  hourglass: {
    places: [
      [0, 0],
      [0, 1.5],
      [0, 3],
      [1.3, 0.75],
      [1.3, 2.25],
      [2.6, 1.5],
      [3.9, 0.75],
      [3.9, 2.25],
      [5.2, 0],
      [5.2, 1.5],
      [5.2, 3],
    ],
    lines: [
      [0, 1, 2],
      [0, 3, 5, 7, 10],
      [2, 4, 5, 6, 8],
      [1, 3],
      [1, 4],
      [9, 6],
      [9, 7],
      [8, 9, 10],
    ],
    homes: [
      [0, 1, 2],
      [8, 9, 10],
    ],
  },
  rectangles: {
    places: [
      [0, 0],
      [0, 1.4],
      [0, 2.8],
      [1.5, 0],
      [1.5, 1.4],
      [1.5, 2.8],
      [3.9, 0],
      [3.9, 1.4],
      [3.9, 2.8],
      [5.4, 0],
      [5.4, 1.4],
      [5.4, 2.8],
      [2.3, 1.4],
      [3.1, 1.4],
    ],
    lines: [
      [0, 1, 2],
      [0, 3],
      [1, 4, 12, 13, 7, 10],
      [2, 5],
      [3, 4, 5],
      [6, 7, 8],
      [6, 9],
      [8, 11],
      [9, 10, 11],
    ],
    homes: [
      [0, 1, 2],
      [9, 10, 11],
    ],
  },
  letterA: {
    places: [
      [0, 4.2],
      [0.8, 2.8],
      [1.6, 1.4],
      [2.4, 0],
      [3.2, 1.4],
      [4, 2.8],
      [4.8, 4.2],
      [2.4, 2.8],
    ],
    lines: [
      [0, 1, 2, 3, 4, 5, 6],
      [1, 7, 5],
    ],
    homes: [
      [0, 1, 2],
      [4, 5, 6],
    ],
  },
};

export const BOARD_NAMES = Object.keys(BOARDS) as BoardName[];

/** The width and height of a board, with half a step of room around the outer places. */
export const sizeOf = ({ places }: Board) =>
  [0, 1].map((axis) => Math.max(...places.map((place) => place[axis])) + 1) as [width: number, height: number];
