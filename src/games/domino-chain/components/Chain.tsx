import { START, type Domino } from '../logic/engine';

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [
    [-1, -1],
    [1, 1],
  ],
  3: [
    [-1, -1],
    [0, 0],
    [1, 1],
  ],
  4: [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  5: [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  6: [
    [-1, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1],
  ],
};

/** One domino, standing; the first number is at the top. */
function Stone({
  x,
  y,
  stone,
  start,
  end,
}: {
  x: number;
  y: number;
  stone: Domino | null;
  start: boolean;
  end: 0 | 1 | null;
}) {
  if (!stone)
    return (
      <rect
        x={x + 0.6}
        y={y + 0.6}
        width="18.8"
        height="38.8"
        rx="3.5"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="2.5 2"
      />
    );
  return (
    <g className="domino" transform={`translate(${x} ${y})`}>
      <rect
        x="0.6"
        y="0.6"
        width="18.8"
        height="38.8"
        rx="3.5"
        fill={start ? '#ffe39a' : '#fff'}
        stroke="#17203a"
        strokeWidth="1"
      />
      {end !== null && (
        <rect
          x="2"
          y={2 + end * 18.5}
          width="16"
          height="17.5"
          rx="2.5"
          fill="none"
          stroke="var(--player)"
          strokeWidth="1.8"
        />
      )}
      <path d="M4 20h12" stroke="#17203a" strokeWidth="0.8" />
      {stone.map((n, half) =>
        PIPS[n].map(([a, b], i) => (
          <circle key={`${half}-${i}`} cx={10 + a * 4.6} cy={10.5 + half * 19 + b * 4.6} r="1.8" fill="#17203a" />
        ))
      )}
    </g>
  );
}

/** A chain going down on the left and up again on the right, so that equal numbers always touch. The open end has a frame. */
export function Chain({ chain, length }: { chain: Domino[]; length: number }) {
  const all = length + 1;
  const down = Math.ceil(all / 2);
  const stones: (Domino | null)[] = [START, ...chain, ...Array(length - chain.length).fill(null)];
  return (
    <svg viewBox={`0 0 48 ${down * 40}`} className="h-full w-full" aria-hidden="true">
      {stones.map((stone, i) => {
        const up = i >= down;
        const last = i === chain.length && chain.length < length;
        return (
          <Stone
            key={i}
            x={up ? 26 : 2}
            y={(up ? all - 1 - i + (down * 2 - all) : i) * 40}
            stone={stone && up ? [stone[1], stone[0]] : stone}
            start={i === 0}
            end={last ? (up ? 0 : 1) : null}
          />
        );
      })}
      <path d={`M22 ${down * 40 - 10}h4`} stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
