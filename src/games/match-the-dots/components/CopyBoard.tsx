import { useRef, useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import type { Point } from '@/games/shared/logic/strokes';
import { useGameTexts } from '@/games/shared/texts';
import { areNext, edge, GRID, hasEdge, type Edge, type Figure } from '../logic/engine';
import { TEXTS } from '../texts';
import { svgPoint } from './svgPoint';

const DOTS = Array.from({ length: GRID * GRID }, (_, i) => i);
const STEP = 30;
const at = (dot: number): Point => ({ x: 20 + (dot % GRID) * STEP, y: 20 + Math.floor(dot / GRID) * STEP });
/** A finger put down may be far from a dot; one that passes by has to come closer. */
const DOWN = 14;
const PASS = 9;

interface CopyBoardProps {
  board: Figure;
  player: number;
  /** True when the line belongs to the figure. */
  onDraw: (a: number, b: number) => boolean;
}

/** The figure, and an empty grid to draw it again: along the dots with a finger, or by tapping one dot after the other. */
export function CopyBoard({ board, player, onDraw }: CopyBoardProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const svg = useRef<SVGSVGElement>(null);
  const [from, setFrom] = useState<number | null>(null);
  const [finger, setFinger] = useState<Point | null>(null);
  const [wrong, setWrong] = useState(0);
  const moved = useRef(false);

  const near = (p: Point, reach: number) => DOTS.find((dot) => Math.hypot(at(dot).x - p.x, at(dot).y - p.y) < reach);
  const visit = (dot: number) => {
    if (
      from !== null &&
      from !== dot &&
      areNext(from, dot) &&
      !hasEdge(board.done, edge(from, dot)) &&
      !onDraw(from, dot)
    )
      setWrong(wrong + 1);
    setFrom(dot);
  };

  return (
    <div className="copy-pair">
      <svg
        viewBox="0 0 100 100"
        className="copy-model"
        role="img"
        aria-label={fill(s.figure, { lines: board.figure.map(([a, b]) => `${a + 1}–${b + 1}`).join(', ') })}
      >
        <Dots lines={board.figure} color="var(--ink)" />
      </svg>
      <svg
        key={wrong}
        ref={svg}
        viewBox="0 0 100 100"
        className={`copy-own ${wrong > 0 ? 'shake-no' : ''}`}
        onPointerDown={(e) => {
          const p = svgPoint(svg.current!, e);
          const dot = near(p, DOWN);
          if (dot === undefined) return setFrom(null);
          svg.current!.setPointerCapture(e.pointerId);
          moved.current = false;
          setFinger(p);
          visit(dot);
        }}
        onPointerMove={(e) => {
          if (!finger) return;
          const p = svgPoint(svg.current!, e);
          setFinger(p);
          const dot = near(p, PASS);
          if (dot === undefined || dot === from) return;
          moved.current = true;
          visit(dot);
        }}
        onPointerUp={() => {
          setFinger(null);
          // after a tap the dot stays chosen, for the next tap
          if (moved.current) setFrom(null);
        }}
        onPointerCancel={() => {
          setFinger(null);
          setFrom(null);
        }}
      >
        <Dots lines={board.done} color={PLAYER_COLORS[player]} />
        {from !== null && finger && (
          <path
            d={`M${at(from).x} ${at(from).y}L${finger.x} ${finger.y}`}
            stroke={PLAYER_COLORS[player]}
            className="copy-line match-loose"
          />
        )}
        {DOTS.map((dot) => (
          <circle
            key={dot}
            cx={at(dot).x}
            cy={at(dot).y}
            r="11"
            className={`copy-dot ${from === dot ? 'copy-chosen' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={fill(s.dot, { n: dot + 1 })}
            aria-pressed={from === dot}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') visit(dot);
            }}
          />
        ))}
      </svg>
    </div>
  );
}

function Dots({ lines, color }: { lines: readonly Edge[]; color: string }) {
  return (
    <>
      {lines.map(([a, b]) => (
        <path
          key={`${a}-${b}`}
          d={`M${at(a).x} ${at(a).y}L${at(b).x} ${at(b).y}`}
          stroke={color}
          className="copy-line"
        />
      ))}
      {DOTS.map((dot) => (
        <circle key={dot} cx={at(dot).x} cy={at(dot).y} r="4" fill="var(--ink)" />
      ))}
    </>
  );
}
