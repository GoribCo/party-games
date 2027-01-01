import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';

/** Warmer as the number gets higher. */
const TINTS = ['#0369a1', '#0f766e', '#3f6212', '#b45309', '#c2410c', '#be1142'];

function Corner({ value }: { value: string }) {
  return (
    <text x={10.5} y={18} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff" className="font-display">
      {value}
    </text>
  );
}

/** The front of a number card: a big number on a biscuit, and the number again in two corners. */
export function CardFace({ value }: { value: number }) {
  const { s, fill, num } = useGameTexts(TEXTS);
  return (
    <svg viewBox="0 0 60 84" className="block w-full" role="img" aria-label={fill(s.card, { n: value })}>
      <rect x={0.5} y={0.5} width={59} height={83} rx={5} fill="#fff" stroke="#c9c2b4" strokeWidth={0.6} />
      <rect x={4} y={4} width={52} height={76} rx={3} fill={TINTS[value - 1]} />
      <circle cx={30} cy={42} r={20.5} fill="#f3d3a1" stroke="#b06f2a" strokeWidth={1.6} />
      <circle cx={30} cy={42} r={17.6} fill="none" stroke="#c98a3f" strokeWidth={0.9} strokeDasharray="2.4 2" />
      <text x={30} y={53.5} textAnchor="middle" fontSize={34} fontWeight={700} fill="#4a2508" className="font-display">
        {num(value)}
      </text>
      <Corner value={num(value)} />
      <g transform="rotate(180 30 42)">
        <Corner value={num(value)} />
      </g>
      {value === 6 && (
        <g fill="#fde68a" className="sparkle">
          {[
            [46, 14, 0.9],
            [14, 70, 0.9],
          ].map(([x, y, s]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) scale(${s})`}
              d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"
            />
          ))}
        </g>
      )}
    </svg>
  );
}
