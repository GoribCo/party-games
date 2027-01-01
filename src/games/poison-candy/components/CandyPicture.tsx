import { useId } from 'react';

const COLORS = ['#cf4f38', '#2f62c4', '#dca023', '#2c8f6b', '#7d5bbe', '#c44c7c'];

/** A wrapped candy. Colour and pattern together are different for each of 24, so everyone can remember their own. */
export function CandyPicture({ index }: { index: number }) {
  const clip = useId();
  const color = COLORS[index % COLORS.length];
  const pattern = Math.floor(index / COLORS.length) % 4;
  return (
    <svg viewBox="0 0 100 64" className="block h-full w-full" aria-hidden="true">
      <g transform="rotate(-12 50 32)">
        {/* the twisted ends of the wrapper */}
        {[0, 180].map((turn) => (
          <g key={turn} transform={`rotate(${turn} 50 32)`}>
            <path d="M29 32 5 15q5 8 1 11 5 6 0 12 4 4-1 11Z" fill={color} />
            <path
              d="M28 32 9 22M28 32 8 32M28 32 9 42"
              stroke="#fff"
              strokeOpacity="0.55"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        ))}
        <clipPath id={clip}>
          <circle cx="50" cy="32" r="23" />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <path d="M27 9h46v46H27z" fill={color} />
          {pattern === 1 && (
            <path d="M30 60 50 4M44 64 64 8M58 68 78 12" stroke="#fff" strokeOpacity="0.85" strokeWidth="5.5" />
          )}
          {pattern === 2 &&
            [
              [38, 24],
              [54, 18],
              [47, 34],
              [63, 30],
              [37, 43],
              [56, 47],
            ].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" fillOpacity="0.88" />)}
          {pattern === 3 && (
            <path
              d="M50 32c0-4 6-4 6 1 0 8-13 8-13-1 0-13 21-13 21 1 0 16-28 17-28-1"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.88"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}
          <circle cx="50" cy="32" r="23" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="5" />
        </g>
        <path
          d="M36 23q4-7 11-8"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.75"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
