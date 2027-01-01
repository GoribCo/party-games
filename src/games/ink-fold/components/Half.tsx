import { useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { DEPTH, INK, type Drop, type Game, type Place, type Player } from '../logic/engine';
import { TEXTS } from '../texts';

interface HalfProps {
  game: Game;
  player: Player;
  /** On a phone held sideways the halves lie side by side, with the fold between them. */
  sideways: boolean;
  /** Ink that is on this half but not yet pressed onto the other one. */
  wet: Place | null;
  /** This half is being folded over the other one. */
  folding: boolean;
  onDrop: ((place: Place) => void) | null;
}

/** One half of the sheet. The drawing is 100 along the fold and 60 away from it. */
export function Half({ game, player, sideways, wet, folding, onDrop }: HalfProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const [aim, setAim] = useState<Place | null>(null);
  // the first player has the lower or the left half
  const near = sideways ? player === 1 : player === 0;
  const at = ({ along, away }: Place) => {
    const a = along * 100;
    const b = (near ? away : DEPTH - away) * 100;
    return sideways ? { x: b, y: a } : { x: a, y: b };
  };
  const placeOf = (e: React.PointerEvent): Place => {
    const box = e.currentTarget.getBoundingClientRect();
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const x = clamp((e.clientX - box.left) / box.width);
    const y = clamp((e.clientY - box.top) / box.height);
    const [along, b] = sideways ? [y, x] : [x, y];
    return { along, away: (near ? b : 1 - b) * DEPTH };
  };
  const key = (e: React.KeyboardEvent) => {
    if (!onDrop) return;
    const now = aim ?? { along: 0.5, away: DEPTH / 2 };
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setAim(null);
      return onDrop(now);
    }
    const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key] ?? [0, 0];
    if (!dx && !dy) return;
    e.preventDefault();
    const [da, db] = sideways ? [dy, dx] : [dx, dy];
    setAim({
      along: Math.min(1, Math.max(0, now.along + da * 0.02)),
      away: Math.min(DEPTH, Math.max(0, now.away + (near ? db : -db) * 0.02)),
    });
  };

  const blot = (d: Place, i: number | string, strong: boolean) => {
    const { x, y } = at(d);
    return <Blot key={i} x={x} y={y} seed={Math.round(d.along * 997)} opacity={strong ? 1 : 0.55} />;
  };
  // ink a player dropped is dark on their own half, and pressed ink on the other one a little paler
  const strong = (d: Drop) => d.player === player;

  return (
    <div
      className={`ink-half ${near ? 'ink-near' : 'ink-far'} ${folding ? 'ink-folding' : ''} ${onDrop ? 'ink-active' : ''}`}
    >
      <svg
        viewBox={sideways ? '0 0 60 100' : '0 0 100 60'}
        className="h-full w-full"
        role={onDrop ? 'button' : 'img'}
        tabIndex={onDrop ? 0 : -1}
        aria-label={onDrop ? s.aim : fill(s.halfOf, { n: player + 1 })}
        onKeyDown={key}
        onPointerDown={(e) => {
          if (!onDrop) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setAim(placeOf(e));
        }}
        onPointerMove={(e) => aim && setAim(placeOf(e))}
        onPointerCancel={() => setAim(null)}
        onPointerUp={(e) => {
          if (!onDrop || !aim) return;
          setAim(null);
          onDrop(placeOf(e));
        }}
      >
        {game.drops.map((d, i) => blot(d, i, strong(d)))}
        {game.men[player].map((m, i) => {
          const { x, y } = at(m);
          return <Man key={i} x={x} y={y} out={m.out} color={PLAYER_COLORS[player]} />;
        })}
        {wet && blot(wet, 'wet', true)}
        {aim && onDrop && (
          <circle
            cx={at(aim).x}
            cy={at(aim).y}
            r={INK * 100}
            fill="none"
            stroke="#7a1f1f"
            strokeWidth="0.7"
            strokeDasharray="1.6 1.2"
          />
        )}
      </svg>
    </div>
  );
}

/** A drop of ink with an uneven edge, always the same for the same drop. */
function Blot({ x, y, seed, opacity }: { x: number; y: number; seed: number; opacity: number }) {
  const r = INK * 100;
  const points = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * 2 * Math.PI;
    const size = r * (0.9 + 0.18 * Math.abs(Math.sin(seed * 1.7 + i * 2.3)));
    return `${(x + Math.cos(angle) * size).toFixed(2)},${(y + Math.sin(angle) * size).toFixed(2)}`;
  });
  return (
    <polygon
      points={points.join(' ')}
      fill="#b3262b"
      stroke="#b3262b"
      strokeWidth="1"
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
}

function Man({ x, y, out, color }: { x: number; y: number; out: boolean; color: string }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={out ? 0.6 : 1}
    >
      <circle cy="-3.1" r="1.5" fill={color} />
      <path d="M0-1.6V1.2M-2.3-.6 0-.9 2.3-.6M-1.8 4.4 0 1.2 1.8 4.4" />
      {out && <path d="M-3.6-4.4 3.6 4.4M3.6-4.4-3.6 4.4" stroke="#17203a" strokeWidth="1.1" className="ink-cross" />}
    </g>
  );
}
