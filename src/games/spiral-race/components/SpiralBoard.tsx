import { memo } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { BOARDS, type SpiralRoad } from '../logic/engine';
import { fieldRadius, GOAL_RADIUS, SIZE, spiral, type Point } from '../logic/spiral';
import { TEXTS } from '../texts';

type DrawnRoad = Exclude<SpiralRoad, 'key'>;
const FIELDS: Record<DrawnRoad, Point[]> = {
  short: spiral(BOARDS.short.goal),
  long: spiral(BOARDS.long.goal),
  numbers: spiral(BOARDS.numbers.goal),
};

/** Where the pieces on one field stand, so that all of them can be seen. */
function spread(count: number, i: number, r: number): Point {
  if (count === 1) return { x: 0, y: 0 };
  const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
  return { x: Math.cos(angle) * r, y: Math.sin(angle) * r };
}

interface SpiralBoardProps {
  road: DrawnRoad;
  /** What is written on the fields, when it is not their place on the road. */
  numbers: number[];
  /** Where each piece is drawn. */
  places: number[];
  /** Whose piece stands out. */
  active: number | null;
}

export function SpiralBoard({ road, numbers, places, active }: SpiralBoardProps) {
  const { num } = useGameTexts(TEXTS);
  const { goal } = BOARDS[road];
  const r = fieldRadius(goal);
  // the active piece is drawn last, on top
  const order = places.map((_, p) => p).sort((a, b) => Number(a === active) - Number(b === active));
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full select-none" aria-hidden="true">
      <Track road={road} numbers={numbers} />
      {order.map((p) => {
        const here = places.flatMap((place, q) => (place === places[p] ? [q] : []));
        const off = spread(here.length, here.indexOf(p), places[p] === goal ? GOAL_RADIUS * 0.55 : r * 0.62);
        const { x, y } = FIELDS[road][places[p]];
        const size = r * (here.length > 1 ? 0.62 : 0.82);
        return (
          <g
            key={p}
            style={{ transform: `translate(${x + off.x}px, ${y + off.y}px)` }}
            className="transition-transform duration-150 motion-reduce:transition-none"
          >
            {p === active && <circle r={size + 1.1} fill="none" stroke="#17203a" strokeWidth="0.7" />}
            <circle r={size} fill={PLAYER_COLORS[p]} stroke="#fff" strokeWidth="0.8" />
            <text textAnchor="middle" dy="0.35em" fontSize={size * 1.25} fontWeight="800" fill="#fff">
              {num(p + 1)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The path itself never changes during a game. */
const Track = memo(function Track({ road, numbers }: Pick<SpiralBoardProps, 'road' | 'numbers'>) {
  const { s, num } = useGameTexts(TEXTS);
  const { goal, jumps } = BOARDS[road];
  const fields = FIELDS[road];
  const r = fieldRadius(goal);
  return (
    <>
      <rect width={SIZE} height={SIZE} rx="5" fill="var(--table)" />
      <polyline
        points={fields.map((f) => `${f.x.toFixed(2)},${f.y.toFixed(2)}`).join(' ')}
        fill="none"
        stroke="#fff"
        strokeWidth={r * 0.9}
        strokeLinejoin="round"
        opacity="0.55"
      />
      {fields.slice(0, goal).map(({ x, y }, n) => {
        const jump = jumps[n];
        const fill = jump === undefined ? '#fff' : jump === 'start' ? '#17203a' : jump > 0 ? '#1d7460' : '#b84425';
        return (
          <g key={n} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
            <circle r={r} fill={fill} />
            {jump === 'start' ? (
              // a little spiral
              <path
                d="M0 0C.5-.6 1.3 0 1 .8.6 1.8-.9 1.7-1.4.7-2-.8-.8-2.2.7-2 2.5-1.8 3.2.2 2.5 1.7"
                transform={`scale(${r / 4.3})`}
                fill="none"
                stroke="#fff"
                strokeWidth="0.75"
                strokeLinecap="round"
              />
            ) : n === 0 ? (
              <path
                d="M-1.4-2.2 2 0-1.4 2.2z"
                transform={`scale(${r / 4.3})`}
                fill="#17203a"
                stroke="#17203a"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
            ) : (
              <text
                textAnchor="middle"
                dy="0.35em"
                fontSize={r * (road === 'numbers' ? 1.25 : jump === undefined ? 0.85 : 1)}
                fontWeight="800"
                fill={road === 'numbers' ? '#17203a' : jump === undefined ? '#5a657c' : '#fff'}
              >
                {jump === undefined ? num(numbers[n - 1] ?? n) : `${jump > 0 ? '+' : '−'}${num(Math.abs(jump))}`}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={fields[goal].x} cy={fields[goal].y} r={GOAL_RADIUS} fill="#e9b949" stroke="#fff" strokeWidth="1.2" />
      <text
        x={fields[goal].x}
        y={fields[goal].y}
        textAnchor="middle"
        dy="0.35em"
        fontSize="3.6"
        fontWeight="800"
        fill="#17203a"
      >
        {s.goal}
      </text>
    </>
  );
});
