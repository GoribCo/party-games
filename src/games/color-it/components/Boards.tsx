import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { SUITS } from '@/games/shared/cards/suits';
import { CANDIES, CATERPILLARS, CIRCLES, linesIn, partsOf, PRESENT, SQUARES, TREE } from '../logic/fill';

const GREEN = '#7fbf6a';

/** One player's caterpillars, colored from the first one on. */
export function Caterpillars({ filled }: { filled: number }) {
  const before = CATERPILLARS.map((_, i) => CATERPILLARS.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <svg viewBox="0 0 62 100" className="h-full w-full" aria-hidden="true">
      {CATERPILLARS.map((parts, i) => (
        <g key={i} transform={`translate(${9 + (i % 2) * 2} ${8 + i * 12.2})`}>
          {Array.from({ length: parts }, (_, k) => parts - 1 - k).map((k) => (
            <circle
              key={k}
              cx={(k + 1) * 9.4}
              cy={k % 2 === 0 ? 0.9 : -0.9}
              r="5"
              fill={before[i] + k < filled ? 'var(--player)' : '#fff'}
              stroke="#17203a"
              strokeWidth="0.8"
              className="transition-[fill] duration-300"
            />
          ))}
          <path d="M-2-4.5-3.6-7.4M2-4.5 3.6-7.4" stroke="#17203a" strokeWidth="0.8" strokeLinecap="round" />
          <circle r="5.2" fill={GREEN} stroke="#17203a" strokeWidth="0.8" />
          <path d="M-1.7-1.2v.01M1.7-1.2v.01" stroke="#17203a" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M-1.8 1.3Q0 3 1.8 1.3" fill="none" stroke="#17203a" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/** One player's lines, crossed out one after the other. */
export function Lines({ filled }: { filled: number }) {
  return (
    <svg viewBox="0 0 60 88" className="h-full w-full" aria-hidden="true">
      <rect width="60" height="88" rx="4" fill="#fff" />
      {Array.from({ length: partsOf('lines') }, (_, i) => {
        const [x, y] = [(i % 5) * 11 + 8, Math.floor(i / 5) * 10.4 + 7.6];
        return (
          <g key={i} strokeWidth="1.5" strokeLinecap="round">
            <path d={`M${x} ${y - 3.4}v6.8`} stroke="#8791a5" />
            {i < filled && <path d={`M${x - 3.6} ${y + 1.6}l7.2-3.2`} stroke="var(--player)" strokeWidth="1.9" />}
          </g>
        );
      })}
    </svg>
  );
}

const INK = '#17203a';

/** One player's tree: balls from the bottom row up, and the star at the top. */
export function Tree({ filled }: { filled: number }) {
  return (
    <svg viewBox="0 0 80 100" className="h-full w-full" aria-hidden="true">
      <rect x="35" y="86" width="10" height="11" rx="1.5" fill="#8a5a33" />
      <path d="M40 10 78 88H2z" fill="#2f8f5b" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {TREE.map((balls, row) =>
        Array.from({ length: balls }, (_, i) => {
          const on = TREE.slice(0, row).reduce((n, b) => n + b, i) < filled;
          const [x, y] = [40 + (i - (balls - 1) / 2) * 11, 81 - row * 11.6];
          if (row === TREE.length - 1)
            return (
              <path
                key={`${row}-${i}`}
                d="m40 1 3 6.2 6.8 1-4.9 4.8 1.1 6.8L40 16.6l-6 3.2 1.1-6.8-4.9-4.8 6.8-1z"
                fill={on ? '#ffc83d' : '#fff'}
                stroke={INK}
                strokeWidth="0.9"
                strokeLinejoin="round"
                className="transition-[fill] duration-300"
              />
            );
          return (
            <circle
              key={`${row}-${i}`}
              cx={x}
              cy={y}
              r="4.5"
              fill={on ? 'var(--player)' : '#fff'}
              stroke={INK}
              strokeWidth="0.8"
              className="transition-[fill] duration-300"
            />
          );
        })
      )}
    </svg>
  );
}

/** One player's circles: the dots on each are joined line by line. */
export function Circles({ filled }: { filled: number }) {
  return (
    <svg viewBox="0 0 64 96" className="h-full w-full" aria-hidden="true">
      {CIRCLES.map((dots, c) => {
        const before = CIRCLES.slice(0, c).reduce((n, d) => n + linesIn(d), 0);
        const at = (i: number) => {
          const angle = (i / dots) * 2 * Math.PI - Math.PI / 2;
          return [Math.cos(angle) * 12, Math.sin(angle) * 12].map((v) => Number(v.toFixed(2)));
        };
        const lines = Array.from({ length: dots }, (_, a) =>
          Array.from({ length: dots - a - 1 }, (_, b) => [a, a + b + 1])
        ).flat();
        return (
          <g key={c} transform={`translate(${16 + (c % 2) * 32} ${16 + Math.floor(c / 2) * 32})`}>
            <circle r="12" fill="#fff" stroke="#8791a5" strokeWidth="1" />
            {lines.map(
              ([a, b], i) =>
                i + before < filled && (
                  <path
                    key={i}
                    d={`M${at(a)}L${at(b)}`}
                    stroke="var(--player)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )
            )}
            {Array.from({ length: dots }, (_, i) => (
              <circle key={i} cx={at(i)[0]} cy={at(i)[1]} r="1.9" fill={INK} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** The candies in a triangle, mixed so that the colors do not lie in rows; `order` counts the candies of one color. */
const TRIANGLE = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: row + 1 }, (_, col) => ({ x: 40 + (col - row / 2) * 15, y: 9 + row * 14 }))
)
  .flat()
  .map((place, i) => ({ ...place, color: i % CANDIES.length, order: Math.floor(i / CANDIES.length) }));

/** One player's candies; the ones taken leave an empty place. */
export function Candies({ taken }: { taken: number[] }) {
  return (
    <svg viewBox="0 0 80 74" className="h-full w-full" aria-hidden="true">
      {TRIANGLE.map(({ x, y, color, order }, i) => {
        const gone = order < taken[color];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle
              r="6.5"
              fill="none"
              stroke="var(--ink)"
              strokeOpacity="0.35"
              strokeWidth="0.7"
              strokeDasharray="1.6 1.6"
            />
            <g className="candy" data-gone={gone || undefined}>
              <circle r="6.5" fill={SUITS[color].color} stroke={INK} strokeWidth="0.8" />
              <g transform="translate(-3.6 -3.6) scale(0.3)" fill="#fff">
                {SUITS[color].shape}
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** One present for two: one colors from the top left, the other from the bottom right. */
export function Present({ filled }: { filled: number[] }) {
  const { columns, rows } = PRESENT;
  const all = columns * rows;
  return (
    <svg viewBox="0 0 88 104" className="h-full w-full" aria-hidden="true">
      <path
        d="M44 17C30 17 20 12 24 5s17 0 20 12c3-12 16-19 20-12s-6 12-20 12z"
        fill="#c0392b"
        stroke={INK}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="2" y="17" width="84" height="85" rx="3" fill="#fff" stroke={INK} strokeWidth="1.4" />
      {Array.from({ length: all }, (_, i) => {
        // column by column, so that the two meet in the middle
        const [x, y] = [4 + Math.floor(i / rows) * 11.45, 19 + (i % rows) * 11.6];
        const owner = i < filled[0] ? 0 : i >= all - filled[1] ? 1 : null;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="10.7"
              height="10.8"
              rx="1.5"
              fill={owner === null ? '#eef1f7' : PLAYER_COLORS[owner]}
              className="transition-[fill] duration-300"
            />
            {owner === 0 && (
              <path d={`M${x + 3.35} ${y + 3.4}l4 4m0-4-4 4`} stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
            )}
            {owner === 1 && <circle cx={x + 5.35} cy={y + 5.4} r="2.3" fill="none" stroke="#fff" strokeWidth="1.3" />}
          </g>
        );
      })}
    </svg>
  );
}

/** Where the two dice come to rest: in the box, or beside it. */
const INSIDE = [
  { x: 20, y: 11, turn: -8 },
  { x: 32, y: 12, turn: 12 },
];
const BESIDE = [
  { x: 4.5, y: 14, turn: 24 },
  { x: 47.5, y: 15, turn: -20 },
];

/** One player's squares, and above them the box with the dice of the last throw. */
export function Box({
  filled,
  thrown,
  num,
}: {
  filled: number;
  thrown: { dice: number[]; inside: boolean[] } | null;
  num: (n: number) => string;
}) {
  return (
    <svg viewBox="0 0 52 110" className="h-full w-full" aria-hidden="true">
      <rect x="11" y="2" width="30" height="18" rx="2.5" fill="#8a5a33" stroke={INK} strokeWidth="0.9" />
      <rect x="13.5" y="4.5" width="25" height="13" rx="1.5" fill="#c99a6b" />
      {thrown?.dice.map((n, i) => {
        const { x, y, turn } = (thrown.inside[i] ? INSIDE : BESIDE)[i];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`} opacity={thrown.inside[i] ? 1 : 0.6}>
            <rect x="-4" y="-4" width="8" height="8" rx="1.6" fill="#fff" stroke={INK} strokeWidth="0.7" />
            <text textAnchor="middle" dy="0.35em" fontSize="6" fontWeight="800" fill={INK}>
              {num(n)}
            </text>
          </g>
        );
      })}
      {Array.from({ length: SQUARES.columns * SQUARES.rows }, (_, i) => {
        const [x, y] = [(i % SQUARES.columns) * 8.4 + 5.2, Math.floor(i / SQUARES.columns) * 8.4 + 25];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="7.6" height="7.6" rx="1.2" fill="#fff" stroke={INK} strokeWidth="0.6" />
            {i < filled && (
              <path d="M1.6 1.6 6 6M6 1.6 1.6 6" stroke="var(--player)" strokeWidth="1.7" strokeLinecap="round" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
