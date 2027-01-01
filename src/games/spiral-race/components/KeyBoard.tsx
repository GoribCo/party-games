import { memo } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { PARTS } from '../logic/engine';
import { GOAL_RADIUS, KEY_RADIUS, SIZE, twoSpirals } from '../logic/spiral';
import { TEXTS } from '../texts';

const PATHS = twoSpirals(PARTS.length);
/** How many parts come before each field. */
const BEFORE = PARTS.map((_, i) => PARTS.slice(0, i).reduce((sum, parts) => sum + parts, 0));

/** One part of a field, like a piece of a cake. */
function slice(i: number, parts: number, r: number): string {
  const at = (part: number) => {
    const angle = (part / parts) * 2 * Math.PI - Math.PI / 2;
    return `${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`;
  };
  return `M0 0L${at(i)}A${r} ${r} 0 0 1 ${at(i + 1)}Z`;
}

interface KeyBoardProps {
  /** Parts each of the two players has colored. */
  done: number[];
  /** Whose start stands out. */
  active: number | null;
}

/** Two paths, one for each player, and the key in the middle. */
export const KeyBoard = memo(function KeyBoard({ done, active }: KeyBoardProps) {
  const { num } = useGameTexts(TEXTS);
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full select-none" aria-hidden="true">
      <rect width={SIZE} height={SIZE} rx="5" fill="var(--table)" />
      {PATHS.map(([start, ...fields], p) => (
        <g key={p}>
          <polyline
            points={[start, ...fields, { x: SIZE / 2, y: SIZE / 2 }]
              .map((f) => `${f.x.toFixed(2)},${f.y.toFixed(2)}`)
              .join(' ')}
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity="0.6"
          />
          {fields.map(({ x, y }, i) => (
            <g
              key={i}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}
              stroke="#17203a"
              strokeWidth="0.45"
              strokeLinejoin="round"
            >
              {PARTS[i] === 1 ? (
                <circle r={KEY_RADIUS - 0.4} fill={done[p] > BEFORE[i] ? PLAYER_COLORS[p] : '#fff'} />
              ) : (
                Array.from({ length: PARTS[i] }, (_, part) => (
                  <path
                    key={part}
                    d={slice(part, PARTS[i], KEY_RADIUS - 0.4)}
                    fill={done[p] > BEFORE[i] + part ? PLAYER_COLORS[p] : '#fff'}
                  />
                ))
              )}
            </g>
          ))}
          <g transform={`translate(${start.x.toFixed(2)} ${start.y.toFixed(2)})`}>
            <circle
              r={KEY_RADIUS}
              fill={PLAYER_COLORS[p]}
              stroke={p === active ? '#17203a' : '#fff'}
              strokeWidth={p === active ? 1.2 : 0.8}
            />
            <text textAnchor="middle" dy="0.35em" fontSize="6" fontWeight="800" fill="#fff">
              {num(p + 1)}
            </text>
          </g>
        </g>
      ))}
      <g transform={`translate(${SIZE / 2} ${SIZE / 2})`}>
        <circle r={GOAL_RADIUS} fill="#e9b949" stroke="#fff" strokeWidth="1.2" />
        <path d="M-.6 0H5.2M3.2 0V2.2M5.2 0V2.6" fill="none" stroke="#17203a" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="-2.9" r="2.3" fill="none" stroke="#17203a" strokeWidth="1.3" />
      </g>
    </svg>
  );
});
