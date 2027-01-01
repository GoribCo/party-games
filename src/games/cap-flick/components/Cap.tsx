import { CAP_R } from '../logic/constants';

// the crimped edge of a bottle cap: 21 teeth, as on a real one
const EDGE = `M${Array.from({ length: 168 }, (_, i) => {
  const a = (i / 168) * 2 * Math.PI;
  const r = CAP_R * (0.94 + 0.06 * Math.cos(21 * a));
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
}).join('L')}Z`;

interface CapProps {
  x: number;
  y: number;
  color: string;
  /** Written on the white label. */
  label?: string;
  /** 1 is the size of a cap in play. */
  scale?: number;
  spin?: number;
  faded?: boolean;
}

/** A bottle cap from above, like the one in the picture of the game. */
export function Cap({ x, y, color, label, scale = 1, spin = 0, faded }: CapProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={faded ? 0.45 : 1}>
      <path d={EDGE} transform="translate(0.5 0.9)" fill="#17203a" opacity=".22" />
      <g transform={`rotate(${spin})`}>
        <path d={EDGE} fill={color} />
        <path d={EDGE} fill="#17203a" opacity=".2" />
      </g>
      <circle r={CAP_R * 0.84} fill={color} />
      <path
        d="M-3.06 -1.7 A3.5 3.5 0 0 1 0.4 -3.48"
        fill="none"
        stroke="#fff"
        strokeWidth=".5"
        strokeLinecap="round"
        opacity=".7"
      />
      <circle r={CAP_R * 0.56} fill="#f8fafc" />
      {label && (
        <text
          transform={`rotate(${spin})`}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="3.8"
          fontWeight="800"
          fill="#17203a"
          className="font-display"
        >
          {label}
        </text>
      )}
    </g>
  );
}
