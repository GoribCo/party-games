import { memo, useEffect, useId, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import type { Player } from '../logic/types';
import { nameWidth, useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { currentTotal } from '../logic/engine';

/** Every player has a flavour, light enough to write on. */
const FLAVOURS = ['#cdb7ee', '#ffc48f', '#a5d8f3', '#f7b3bd', '#a4dfc6', '#f7e08a'];
const INK = '#17203a';
/** How much of each scoop sinks into the one under it. */
const OVERLAP = 0.3;

function Cone({ width }: { width: number }) {
  const id = useId();
  return (
    <svg width={width} height={width * 1.1} viewBox="0 0 64 70" aria-hidden="true" className="block shrink-0">
      <clipPath id={id}>
        <path d="M6 2H58L38 66Q32 72 26 66Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="64" height="72" fill="#dda75c" />
        <path d="M36 0H64V72H28Z" fill="#c98f43" opacity=".45" />
        <path
          d="M-10 6 44 76M6 0 60 70M24-4 78 66M-28 12 26 82M74 6 20 76M58 0 4 70M40-4-14 66M92 12 38 82"
          stroke="#a8702d"
          strokeWidth="2"
          opacity=".6"
        />
        <rect width="64" height="9" fill="#17203a" opacity=".14" />
      </g>
    </svg>
  );
}

/** One ball of ice cream with an uneven lower edge. An empty place is only an outline. */
function Scoop({ flavour, empty, next }: { flavour: string; empty: boolean; next: boolean }) {
  const edge =
    'M4 30C4 12 18 2 35 2s31 10 31 28c0 5-1 9-4 12-3 4-7 1-10 3-4 4-8 5-12 2-4-3-7 3-12 3-5 1-7-5-11-4-5 1-9 1-11-4-2-3-2-7-2-12Z';
  return (
    <svg
      viewBox="0 0 70 52"
      className="absolute inset-0 h-full w-full overflow-visible"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {empty ? (
        <path
          d={edge}
          fill={next ? flavour : 'none'}
          fillOpacity=".3"
          stroke={flavour}
          strokeWidth={next ? 2.5 : 1.5}
          strokeDasharray="5 4"
          vectorEffect="non-scaling-stroke"
        />
      ) : (
        <>
          <path d={edge} fill={flavour} />
          <path
            d="M66 30c0 5-1 9-4 12-3 4-7 1-10 3-4 4-8 5-12 2-4-3-7 3-12 3-5 1-7-5-11-4-5 1-9 1-11-4 14 4 44 4 52-22 3-8 1-13-2-17 7 5 10 14 10 27Z"
            fill={INK}
            opacity=".09"
          />
          <path
            d="M14 20c2-7 8-11 15-12"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity=".75"
          />
        </>
      )}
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

/** Scoop height at which every cone fits the table: tall stacks and many players get smaller scoops. */
function scoopSize(stackSize: number, playerCount: number, table: { width: number; height: number }) {
  // a column is 1.35 scoops wide plus padding and gaps
  const byWidth = ((table.width - 18) / playerCount - 11) / 1.35;
  // under a name (32px) come the overlapping scoops, a cone of 1.4 scoops and the total (32px); the rest is padding
  const byHeight = (table.height - 100) / (stackSize * (1 - OVERLAP) + OVERLAP + 1.4);
  return Math.floor(Math.max(12, Math.min(96, byWidth, byHeight)));
}

function ScoopStackBase({ player, stackSize, active = false, fresh = false, winner = false, size }: ScoopStackProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const h = size;
  const w = Math.round(h * 1.35);
  const filled = player.scoops.length;
  const top = filled - 1;

  return (
    <div
      className={`relative flex flex-col items-center rounded-2xl px-1 pt-2 pb-1 transition-colors ${active ? 'bg-white/25' : ''}`}
      aria-label={fill(s.cone, { name: player.name, n: filled, of: stackSize, total: currentTotal(player) })}
    >
      <span
        className="mb-1.5 truncate font-display leading-none font-semibold in-lang-indic:leading-normal"
        style={{
          maxWidth: Math.max(w * 1.2, 40),
          // smaller letters rather than a name cut short
          fontSize: Math.max(8, Math.min(20, Math.max(w * 1.2, 40) / nameWidth(player.name, 0.58))),
        }}
      >
        {player.name}
      </span>

      {/* the top scoop is drawn first, and each one sinks a little into the next */}
      <div className="flex flex-col items-center">
        {Array.from({ length: stackSize }, (_, k) => {
          const i = stackSize - 1 - k;
          const value = player.scoops[i];
          const isFilled = value !== undefined;
          return (
            <div
              key={i}
              className={`relative grid place-items-center font-display leading-none font-bold ${fresh && i === top ? 'animate-popIn' : ''} ${active && i === filled ? 'animate-pulse' : ''}`}
              style={{
                width: w,
                height: h,
                marginBottom: -Math.round(h * OVERLAP),
                zIndex: i + 1,
                color: INK,
                fontSize: h * (h < 24 ? 0.62 : 0.5),
              }}
            >
              <Scoop flavour={FLAVOURS[player.colorIndex]} empty={!isFilled} next={active && i === filled} />
              {/* a little under the middle, as the next scoop will cover the top of this one */}
              {isFilled && <span className="relative translate-y-[18%]">{num(value)}</span>}
            </div>
          );
        })}
      </div>
      <div className="relative">
        <Cone width={Math.round(w * 0.92)} />
        {winner && (
          <Star
            className="absolute -top-2 -right-4 h-8 w-8 animate-popIn fill-[#ffd34d] text-[#d98806]"
            strokeWidth={1.5}
          />
        )}
      </div>
      <span className="mt-1.5 font-display text-2xl leading-none font-bold tabular-nums">
        {num(currentTotal(player))}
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

/** The table, with one cone per player. */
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
    <div ref={box} className={`scroll-area flex overflow-auto rounded-3xl bg-table text-ink ${fit ? 'h-full' : ''}`}>
      <div
        className={`m-auto flex w-max items-end gap-0.5 px-2 py-2 sm:gap-1 ${players.length < 4 ? 'sm:gap-14' : ''}`}
      >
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
