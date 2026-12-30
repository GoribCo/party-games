import { memo, useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import type { Player } from '../logic/types';
import { playerColor } from '../logic/constants';
import { nameWidth, useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { currentTotal } from '../logic/engine';

/** Hand-drawn waffle cone, like the marker drawing in the video. */
export function Cone({ width = 64 }: { width?: number }) {
  return (
    <svg width={width} height={width * 1.05} viewBox="0 0 64 67" aria-hidden className="shrink-0">
      <defs>
        <clipPath id="cone-body">
          <path d="M5 9 L59 9 L47 64 L17 64 Z" />
        </clipPath>
      </defs>
      <path d="M5 9 L59 9 L47 64 L17 64 Z" fill="#f1c88c" />
      <g clipPath="url(#cone-body)" stroke="#a0522d" strokeWidth="1.6" opacity="0.75">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`a${i}`} x1={-20 + i * 10} y1="0" x2={20 + i * 10} y2="70" />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`b${i}`} x1={84 - i * 10} y1="0" x2={44 - i * 10} y2="70" />
        ))}
      </g>
      <path d="M5 9 L59 9 L47 64 L17 64 Z" fill="none" stroke="#3b2414" strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="32" cy="9" rx="28" ry="6" fill="#f8e3c2" stroke="#3b2414" strokeWidth="2.4" />
    </svg>
  );
}

interface ScoopStackProps {
  player: Player;
  stackSize: number;
  active?: boolean;
  /** animate the newest scoop */
  fresh?: boolean;
  winner?: boolean;
  /** scoop height in px */
  size: number;
}

/** Scoop height at which every cone fits the paper: tall stacks and many players get smaller scoops. */
function scoopSize(stackSize: number, playerCount: number, paper: { width: number; height: number }) {
  // a column is 1.35 scoops wide (the cone 1.49) plus padding and gaps
  const byWidth = ((paper.width - 18) / playerCount - 11) / 1.49;
  // under a name (30px) come the overlapping scoops, a cone of 1.56 scoops and the total (28px); the rest is padding
  const byHeight = (paper.height - 96) / (stackSize * 0.82 + 1.56);
  return Math.floor(Math.max(12, Math.min(46, byWidth, byHeight)));
}

function ScoopStackBase({ player, stackSize, active = false, fresh = false, winner = false, size }: ScoopStackProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const color = playerColor(player.colorIndex);
  const h = size;
  const w = Math.round(h * 1.35);
  const filled = player.scoops.length;
  const top = filled - 1;

  return (
    <div
      className={`relative flex flex-col items-center rounded-2xl px-1 pt-2 pb-1 transition-colors ${active ? 'bg-black/[0.04]' : ''}`}
      aria-label={fill(s.cone, { name: player.name, n: filled, of: stackSize, total: currentTotal(player) })}
    >
      <span
        className="mb-1.5 truncate font-hand leading-none in-lang-indic:leading-normal"
        style={{
          maxWidth: Math.max(w * 1.15, 40),
          // smaller letters rather than a name cut short
          fontSize: Math.max(8, Math.min(18, Math.max(w * 1.15, 40) / nameWidth(player.name, 0.46))),
          color: color.solid,
          // highlighter stroke under the active player's name
          backgroundImage: active ? `linear-gradient(transparent 55%, ${color.solid}33 55%)` : undefined,
        }}
      >
        {player.name}
      </span>

      {/* top scoop is drawn first; the stack sits on the cone */}
      <div className="flex flex-col items-center">
        {Array.from({ length: stackSize }, (_, k) => {
          const i = stackSize - 1 - k;
          const value = player.scoops[i];
          const isFilled = value !== undefined;
          const isNext = active && i === filled;
          const isFresh = fresh && i === top;
          const isWin = winner && i === top;
          return (
            <div
              key={i}
              className={`relative flex items-center justify-center rounded-[50%] border-[3px] bg-white font-hand leading-none ${
                isFresh ? 'animate-popIn' : ''
              } ${isNext ? 'animate-pulse' : ''}`}
              style={{
                width: w,
                height: h,
                marginBottom: -Math.round(h * 0.18),
                zIndex: stackSize - i,
                borderColor: color.solid,
                opacity: isFilled || isNext ? 1 : 0.4,
                borderStyle: isNext ? 'dashed' : 'solid',
                color: color.solid,
                fontSize: h * (h < 24 ? 0.75 : 0.55),
                boxShadow: isWin ? '0 0 0 4px #ef4444' : undefined,
              }}
            >
              {isFilled ? num(value) : ''}
            </div>
          );
        })}
      </div>
      <div className="relative" style={{ zIndex: 0 }}>
        <Cone width={Math.round(w * 1.1)} />
        {winner && <Star className="absolute -right-5 -top-3 h-8 w-8 animate-popIn fill-orange-400 text-orange-500" strokeWidth={1.5} />}
      </div>
      <span className="mt-1 font-hand text-lg leading-none text-slate-500">
        = <span className="text-2xl text-slate-800">{num(currentTotal(player))}</span>
      </span>
    </div>
  );
}

export const ScoopStack = memo(ScoopStackBase);

interface PaperBoardProps {
  players: Player[];
  stackSize: number;
  activeId?: string;
  freshId?: string | null;
  winnerIds?: string[];
  /** Fill the space around it and fit in it; otherwise it is as tall as it needs to be. */
  fit?: boolean;
}

/** The sheet of paper on the table, one cone per player, like the video. */
export function PaperBoard({ players, stackSize, activeId, freshId, winnerIds = [], fit = false }: PaperBoardProps) {
  const box = useRef<HTMLDivElement>(null);
  const [paper, setPaper] = useState<{ width: number; height: number } | null>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setPaper({ width, height: fit ? height : Infinity });
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [fit]);

  return (
    <div
      ref={box}
      className={`scroll-area flex overflow-auto rounded-3xl bg-[#fdfcf8] shadow-[0_8px_24px_rgb(23_32_58/0.14)] ring-1 ring-black/5 ${fit ? 'h-full' : ''}`}
    >
      <div className="m-auto flex w-max items-end gap-0.5 px-2 py-2 sm:gap-1">
        {paper &&
          players.map((p) => (
            <ScoopStack
              key={p.id}
              player={p}
              stackSize={stackSize}
              active={p.id === activeId}
              fresh={p.id === freshId}
              winner={winnerIds.includes(p.id)}
              size={scoopSize(stackSize, players.length, paper)}
            />
          ))}
      </div>
    </div>
  );
}
