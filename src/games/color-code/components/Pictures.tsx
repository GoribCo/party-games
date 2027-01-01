import { STROKES } from '../logic/engine';

/** Five colors, each with a shape of its own. */
export const COLORS = ['#1f5fd0', '#c0392b', '#e0a52b', '#157d62', '#7a4fd0'] as const;
const INK = '#17203a';
const SHAPES = [
  <circle key={0} cx="12" cy="12" r="6" />,
  <path key={1} d="m12 5 7 7-7 7-7-7z" />,
  <rect key={2} x="6" y="6" width="12" height="12" rx="1.5" />,
  <path key={3} d="m12 5.5 7 12.5H5z" />,
  <path key={4} d="m12 4 2.3 5.2 5.7.6-4.3 3.8 1.2 5.6-4.9-2.9-4.9 2.9 1.2-5.6L4 9.8l5.7-.6z" />,
];

/** A round paint spot; the white shape in it tells the color to those who cannot see it. */
export function Paint({ color, className }: { color: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11.5" fill={COLORS[color]} />
      <g fill="#fff">{SHAPES[color]}</g>
    </svg>
  );
}

/** 0 up, 1 right, 2 down, 3 left. */
export function Arrow({ direction, color, className }: { direction: number; color?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2 21 12h-5v9.5H8V12H3z"
        transform={`rotate(${direction * 90} 12 12)`}
        fill={color === undefined ? '#fff' : COLORS[color]}
        stroke={INK}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cloud({ drops, className }: { drops: number; className?: string }) {
  return (
    <svg viewBox="0 0 60 56" className={className} aria-hidden="true">
      <path d="M16 30c-14 0-13-17-1-17 2-13 22-14 26-3 15-3 18 20 2 20z" fill="#fff" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: drops }, (_, i) => (
        <path
          key={i}
          d="M0-7C4-1 5 1 5 3.5a5 5 0 0 1-10 0C-5 1-4-1 0-7z"
          transform={`translate(${30 + (i - (drops - 1) / 2) * 11.5} ${i % 2 === 0 ? 43 : 46})`}
          fill="#4a9be0"
          stroke={INK}
          strokeWidth="1.1"
        />
      ))}
    </svg>
  );
}

const LINES = [
  <path key={0} d="M4 16h24" />,
  <path key={1} d="M16 4v24" />,
  <path key={2} d="M7.5 7.5l17 17" />,
  <path key={3} d="M24.5 7.5l-17 17" />,
  <circle key={4} cx="16" cy="16" r="12" />,
  <rect key={5} x="4" y="4" width="24" height="24" rx="1" />,
];

/** A figure is a sum of strokes. */
export function Figure({ strokes, className }: { strokes: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {LINES.filter((_, i) => strokes & STROKES[i])}
    </svg>
  );
}

/** A card with as many dots as the number says. */
export function Dots({ count, color, className }: { count: number; color: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="54" rx="5" fill="#fff" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: count }, (_, i) => (
        <g
          key={i}
          transform={`translate(${count === 5 && i === 4 ? 14 : 5 + (i % 2) * 17} ${count === 5 && i === 4 ? 22 : (count === 6 ? 5 : 8) + Math.floor(i / 2) * (count === 6 ? 17 : 28)}) scale(.52)`}
        >
          <circle cx="12" cy="12" r="11.5" fill={COLORS[color]} />
          <g fill="#fff">{SHAPES[color]}</g>
        </g>
      ))}
    </svg>
  );
}
