import { memo, useId } from 'react';

interface PawnProps {
  label: string;
  /** Just put down. */
  fresh?: boolean;
  color: string;
}

const BODY = 'M22 90C12 88 10 78 17 71c9-7 14-17 15-29h16c1 12 6 22 15 29 7 7 5 17-5 19-10 3-26 3-36 0Z';

/** A Ludu pawn, like those in the picture of the game. */
function PawnBase({ label, fresh = false, color }: PawnProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 80 100"
      role="img"
      aria-label={label}
      className={`h-[92%] w-[92%] no-select ${fresh ? 'animate-popIn' : ''}`}
    >
      <linearGradient id={id}>
        <stop offset="0" stopColor="#fff" stopOpacity=".22" />
        <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#17203a" stopOpacity=".32" />
      </linearGradient>
      <ellipse cx="46" cy="90" rx="30" ry="6" fill="#17203a" opacity=".18" />
      {[color, `url(#${id})`].map((fill) => (
        <g key={fill} fill={fill}>
          <path d={BODY} />
          <rect x="26" y="36" width="28" height="9" rx="4.5" />
          <circle cx="40" cy="21" r="18" />
        </g>
      ))}
      <ellipse cx="33" cy="13" rx="5" ry="3.5" fill="#fff" opacity=".8" transform="rotate(-30 33 13)" />
      <ellipse cx="27" cy="79" rx="6" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-18 27 79)" />
    </svg>
  );
}

export const Pawn = memo(PawnBase);
