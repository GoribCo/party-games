import { useEffect, useState } from 'react';
import type { GameEvent, Spitter } from '../logic/engine';
import { useGameTexts } from '@/games/shared/texts';
import { later } from '@/games/shared/clock';
import { TEXTS } from '../texts';
import { Head, Sandal, type CharState } from './Character';

// Top-down view of an auto-rickshaw driving up the screen. 360x500 view, drawn with `meet`; the road,
// pavements and anything else at the edges extend EX units so tall or wide screens are filled.
const EX = 700;
const W = 360;
const VH = 500;
const SKIN = '#e0a878';

// Front row: front passenger (left) and driver. Back row: three people side by side.
const FRONT: Record<Spitter, { x: number; y: number; shirt: string; dir: 1 | -1 }> = {
  passenger: { x: 125, y: 232, shirt: '#fb923c', dir: -1 },
  driver: { x: 218, y: 232, shirt: '#60a5fa', dir: 1 },
};
const REAR = [
  { id: 'L', x: 112, y: 350, shirt: '#7c3aed' },
  { id: 'M', x: 180, y: 350, shirt: '#f472b6' },
  { id: 'R', x: 248, y: 350, shirt: '#10b981' },
] as const;
// Who slaps whom: the rear person behind the spitter swings the arm on the side nearest the target.
const SLAPPER: Record<Spitter, { rear: 'L' | 'R'; side: 1 | -1 }> = {
  passenger: { rear: 'L', side: 1 },
  driver: { rear: 'R', side: -1 },
};
const SANDAL_IN_HAND = 0.3; // kept small on purpose

const PAVE = [
  { x: -60, y: 10, w: 44, h: 80, c: '#ec9272' },
  { x: -150, y: 120, w: 70, h: 90, c: '#f3f7fa' },
  { x: 356, y: 40, w: 60, h: 70, c: '#8fd0bd' },
  { x: 440, y: 150, w: 70, h: 60, c: '#8fb0dc' },
];

interface SceneProps {
  spitter: Spitter | null;
  /** The one leaning out is only talking. */
  innocent: boolean;
  event: GameEvent | null;
  onSpitterTap: () => void;
}

export function Scene({ spitter, innocent, event, onSpitterTap }: SceneProps) {
  const { s } = useGameTexts(TEXTS);
  // On a hit the arm swings at once; the face reacts when the sandal lands. Both end with the swing.
  const [phase, setPhase] = useState({ id: 0, landed: false, done: false });
  const hitId = event?.type === 'hit' || event?.type === 'oops' ? event.id : null;
  useEffect(() => {
    if (hitId === null) return;
    const stop1 = later(() => setPhase({ id: hitId, landed: true, done: false }), 150);
    const stop2 = later(() => setPhase({ id: hitId, landed: true, done: true }), 650);
    return () => {
      stop1();
      stop2();
    };
  }, [hitId]);
  const current = phase.id === hitId ? phase : null;
  const slap = hitId !== null && !current?.done ? event : null;
  const face = slap && current?.landed ? slap.spitter : null;

  const front = (Object.keys(FRONT) as Spitter[]).map((k) => {
    const p = FRONT[k];
    const state: CharState = face === k ? 'slapped' : spitter === k ? (innocent ? 'talk' : 'spit') : 'idle';
    return (
      <g key={k} transform={`translate(${p.x} ${p.y})`}>
        <ellipse cy="14" rx="28" ry="13" fill={p.shirt} />
        {k === 'driver' ? (
          <g>
            {/* arms out to the handlebar */}
            <path d="M-20 12 L-24 -26 M20 12 L24 -26" stroke={p.shirt} strokeWidth="9" strokeLinecap="round" />
            <circle cx="-24" cy="-28" r="5" fill={SKIN} />
            <circle cx="24" cy="-28" r="5" fill={SKIN} />
          </g>
        ) : (
          <g>
            <path d="M-22 12 L-14 -14 M22 12 L14 -14" stroke={p.shirt} strokeWidth="9" strokeLinecap="round" />
            <circle cx="-13" cy="-16" r="5" fill={SKIN} />
            <circle cx="13" cy="-16" r="5" fill={SKIN} />
          </g>
        )}
        <Head dir={p.dir} state={state} cap={k === 'driver' ? '#1e3a8a' : undefined} tuft={k === 'passenger'} />
      </g>
    );
  });

  const slapper = slap ? SLAPPER[slap.spitter] : null;

  const rear = REAR.map((p) => {
    const swinging = slapper?.rear === p.id;
    const footGone = swinging ? slapper.side : 0; // the foot on the swinging arm's side loses its sandal
    return (
      <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
        {/* legs forward to the floor, bare feet in sandals */}
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <path d={`M${s * 9} 18 L${s * 9} -34`} stroke="#334155" strokeWidth="13" strokeLinecap="round" />
            <g transform={`translate(${s * 9} -60) scale(.26)`}>
              <Sandal foot sole={footGone !== s} />
            </g>
          </g>
        ))}
        <ellipse cy="14" rx="28" ry="13" fill={p.shirt} />
        {/* resting arms, hands on the thighs */}
        {([-1, 1] as const).map((s) =>
          swinging && slapper.side === s ? null : (
            <g key={s}>
              <path d={`M${s * 24} 12 L${s * 13} -20`} stroke={p.shirt} strokeWidth="9" strokeLinecap="round" />
              <circle cx={s * 13} cy="-22" r="5" fill={SKIN} />
            </g>
          )
        )}
        <Head dir={1} state="idle" hair={p.id === 'M' ? '#44403c' : '#1c1917'} />
      </g>
    );
  });

  // The swinging arm: shoulder → just behind the spitter's head. Drawn as a stretching sleeve plus a fist holding a small sandal.
  let swing = null;
  if (slap && slapper) {
    const from = REAR.find((r) => r.id === slapper.rear)!;
    const to = FRONT[slap.spitter];
    const sx = from.x + slapper.side * 24;
    const sy = from.y + 12;
    const fx = to.x;
    const fy = to.y + 30;
    const d = Math.hypot(fx - sx, fy - sy);
    const angle = (Math.atan2(fx - sx, -(fy - sy)) * 180) / Math.PI;
    swing = (
      <g key={slap.id} transform={`translate(${sx} ${sy}) rotate(${angle})`}>
        <g className="arm-ext">
          <rect x="-4.5" y={-d} width="9" height={d} rx="4" fill={from.shirt} />
        </g>
        <g className="fist-ext" style={{ '--d': `${d}px` } as React.CSSProperties}>
          <g transform={`translate(0 ${-50 * SANDAL_IN_HAND - 2}) scale(${SANDAL_IN_HAND})`}>
            <Sandal />
          </g>
          <circle r="5.5" fill={SKIN} stroke="#a16207" strokeWidth="1" />
        </g>
      </g>
    );
  }

  const treads = (w: number, y0: number) =>
    Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={-w / 2} y={y0 + 12 * i} width={w} height="5" fill="#52525b" />
    ));

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#c3dbe9]">
      <svg
        viewBox={`0 0 ${W} ${VH}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full overflow-visible"
        role="img"
        aria-label={s.scene}
      >
        <defs>
          <clipPath id="tire-r">
            <rect x="-13" y="-32" width="26" height="64" rx="7" />
          </clipPath>
          <clipPath id="tire-f">
            <rect x="-9" y="-26" width="18" height="52" rx="5" />
          </clipPath>
        </defs>

        {/* pavements, roofs and road, all scrolling down (the auto drives up) */}
        <rect x={-EX} y={-EX} width={W + 2 * EX} height={VH + 2 * EX} fill="#c3dbe9" />
        <g className="scroll-side">
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(0 ${-480 + i * 240})`}>
              {PAVE.map((b, j) => (
                <rect
                  key={`s${j}`}
                  x={b.x + 7}
                  y={b.y + 9}
                  width={b.w}
                  height={b.h}
                  rx="4"
                  fill="#17203a"
                  opacity=".12"
                />
              ))}
              {PAVE.map((b, j) => (
                <rect key={j} x={b.x} y={b.y} width={b.w} height={b.h} rx="4" fill={b.c} />
              ))}
            </g>
          ))}
        </g>
        <rect x="14" y={-EX} width="332" height={VH + 2 * EX} fill="#5b6d89" />
        <rect x="14" y={-EX} width="4" height={VH + 2 * EX} fill="#f4f4f5" />
        <rect x="342" y={-EX} width="4" height={VH + 2 * EX} fill="#f4f4f5" />
        <g className="scroll-road" fill="#f4f7fa">
          {Array.from({ length: 22 }, (_, i) => (
            <rect key={i} x="177" y={-400 + i * 80} width="6" height="40" />
          ))}
        </g>

        <g className="rattle">
          {/* rear wheels, half under the body: tread scrolls forward (up) */}
          {[64, 296].map((x) => (
            <g key={x} transform={`translate(${x} 398)`}>
              <rect x="-13" y="-32" width="26" height="64" rx="7" fill="#18181b" />
              <g clipPath="url(#tire-r)">
                <g className="tread">{treads(26, -44)}</g>
              </g>
            </g>
          ))}

          {/* its shadow on the road */}
          <path
            d="M84 176 Q84 140 122 124 L150 96 Q194 66 238 96 L266 124 Q304 140 304 176 L304 440 Q304 462 282 462 L106 462 Q84 462 84 440Z"
            fill="#17203a"
            opacity=".22"
          />

          {/* body: nose, green shell, interior floor, seats */}
          <path
            d="M70 160 Q70 124 108 108 L136 80 Q180 50 224 80 L252 108 Q290 124 290 160 L290 424 Q290 446 268 446 L92 446 Q70 446 70 424Z"
            fill="#2fa37f"
            stroke="#1c7659"
            strokeWidth="4"
          />
          <rect x="70" y="140" width="220" height="6" fill="#f4f7fa" opacity=".9" />
          <rect x="84" y="166" width="192" height="266" rx="16" fill="#dfe8f1" />
          <rect x="96" y="200" width="168" height="66" rx="12" fill="#2b4a80" />
          <rect x="90" y="312" width="180" height="82" rx="12" fill="#2b4a80" />
          <rect x="90" y="394" width="180" height="22" rx="8" fill="#203963" />

          {/* front wheel pokes out ahead of the nose, with a mudguard over its rear half */}
          <g transform="translate(180 56)">
            <rect x="-9" y="-26" width="18" height="52" rx="5" fill="#18181b" />
            <g clipPath="url(#tire-f)">
              <g className="tread">{treads(18, -34)}</g>
            </g>
          </g>
          <path d="M163 62 Q180 40 197 62 L197 70 L163 70Z" fill="#26896a" stroke="#1c7659" strokeWidth="2" />
          <circle cx="180" cy="94" r="6" fill="#fef9c3" stroke="#8aa0b8" strokeWidth="2" />
          {/* handlebar */}
          <path d="M180 100 V170" stroke="#52525b" strokeWidth="5" />
          <path d="M150 176 Q180 166 250 176" stroke="#27272a" strokeWidth="6" strokeLinecap="round" fill="none" />

          {front}
          {rear}
          {swing}

          {/* translucent roof so the passengers stay visible from above */}
          <path
            d="M76 150 Q76 130 110 116 L250 116 Q284 130 284 150 L284 430 Q284 440 270 440 L90 440 Q76 440 76 430Z"
            fill="#1c7659"
            opacity=".12"
            stroke="#1c7659"
            strokeOpacity=".5"
            strokeWidth="3"
            pointerEvents="none"
          />
          {[
            [86, 126],
            [274, 126],
            [86, 432],
            [274, 432],
          ].map(([x, y]) => (
            <circle key={x + '-' + y} cx={x} cy={y} r="5" fill="#1c7659" pointerEvents="none" />
          ))}

          {/* tap the spitting head (drawn last so nothing sits on top of it) */}
          {spitter && (
            <rect
              x={FRONT[spitter].x - 46}
              y={FRONT[spitter].y - 46}
              width="92"
              height="92"
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onPointerDown={onSpitterTap}
              aria-label={s.shout}
            />
          )}
        </g>
      </svg>
    </div>
  );
}
