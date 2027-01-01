import { memo } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { flyOf, PIECES, RINGS, SPIDER, THREADS, type Game } from '../logic/engine';

const MIDDLE = 50;
const radius = (ring: number) => 46 - ring * 7.4;
/** A thread of the web; the first one points up and a little to the right, so that the top is open. */
const at = (thread: number, r: number) => {
  const angle = ((thread + 0.5) / THREADS) * 2 * Math.PI - Math.PI / 2;
  return { x: MIDDLE + Math.cos(angle) * r, y: MIDDLE + Math.sin(angle) * r };
};
const show = ({ x, y }: { x: number; y: number }) => `${x.toFixed(2)} ${y.toFixed(2)}`;

/** A piece hangs a little towards the middle, as in a real web. */
function pieceAt(i: number): string {
  const r = radius(Math.floor(i / THREADS));
  const thread = i % THREADS;
  return `M${show(at(thread, r))}Q${show(at(thread + 0.5, r * 0.8))} ${show(at(thread + 1, r))}`;
}

const Fly = () => (
  <>
    <ellipse cx="-1.5" cy="-1" rx="1.9" ry="1" fill="#9fc3dd" transform="rotate(35)" />
    <ellipse cx="1.5" cy="-1" rx="1.9" ry="1" fill="#9fc3dd" transform="rotate(-35)" />
    <ellipse cy="0.4" rx="1.1" ry="1.9" fill="#17203a" />
    <circle cy="-1.7" r="1" fill="#17203a" />
  </>
);

/** The web with everything drawn so far, a fly in each ring, and the spider. */
export const Web = memo(function Web({ game, label, num }: { game: Game; label: string; num: (n: number) => string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full select-none" role="img" aria-label={label} fill="none">
      <circle cx={MIDDLE} cy={MIDDLE} r="48.5" fill="#fff" />
      {Array.from({ length: THREADS }, (_, t) => (
        <path key={t} d={`M50 50L${show(at(t, 48))}`} stroke="#8a97ad" strokeWidth="0.5" />
      ))}
      {Array.from({ length: PIECES }, (_, i) => {
        const player = game.drawn[i];
        const drawn = player !== undefined;
        return (
          <path
            key={i}
            d={pieceAt(i)}
            stroke={!drawn ? '#b9c4d4' : player === SPIDER ? '#17203a' : PLAYER_COLORS[player]}
            strokeWidth={drawn ? 1.9 : 0.6}
            strokeDasharray={drawn ? undefined : '1.2 1.6'}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: RINGS }, (_, ring) => {
        // in the last piece of each ring, a little further in
        const { x, y } = at(THREADS - 0.5, radius(ring) * 0.9 - 3.9);
        const owner = flyOf(game, ring);
        return (
          <g key={ring} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
            {owner === null ? (
              <g transform="scale(1.25)">
                <Fly />
              </g>
            ) : (
              <>
                <circle r="3" fill={PLAYER_COLORS[owner]} />
                <text textAnchor="middle" dy="0.35em" fontSize="4.4" fontWeight="800" fill="#fff">
                  {num(owner + 1)}
                </text>
              </>
            )}
          </g>
        );
      })}
      <g transform="translate(50 52)" stroke="#17203a" strokeWidth="0.7" strokeLinecap="round">
        <path d="M-2-1-5-3.5-6 0M2-1 5-3.5 6 0M-2 0-5.5 1.5-5 4M2 0 5.5 1.5 5 4" />
        <circle r="2.7" fill="#17203a" />
        <circle cy="-2.7" r="1.6" fill="#17203a" />
        <path d="M-.6-3.1h.01M.6-3.1h.01" stroke="#fff" strokeWidth="0.8" />
      </g>
    </svg>
  );
});
