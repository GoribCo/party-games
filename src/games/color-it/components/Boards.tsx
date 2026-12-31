import { CATERPILLARS, LINES } from '../logic/fill';

const GREEN = '#7fbf6a';

/** One player's caterpillars, colored from the first one on. */
export function Caterpillars({ filled }: { filled: number }) {
  const before = CATERPILLARS.map((_, i) => CATERPILLARS.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <svg viewBox="0 0 62 100" className="h-full w-full" aria-hidden="true">
      {CATERPILLARS.map((parts, i) => (
        <g key={i} transform={`translate(${9 + (i % 2) * 2} ${8 + i * 12.2})`}>
          {Array.from({ length: parts }, (_, k) => parts - 1 - k).map((k) => (
            <circle key={k} cx={(k + 1) * 9.4} cy={k % 2 === 0 ? 0.9 : -0.9} r="5" fill={before[i] + k < filled ? 'var(--player)' : '#fff'} stroke="#17203a" strokeWidth="0.8" className="transition-[fill] duration-300" />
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
      {Array.from({ length: LINES }, (_, i) => {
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
