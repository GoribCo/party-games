import { useRef, useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { pathOf, pointOf, type Point } from '@/games/shared/logic/strokes';
import { useGameTexts } from '@/games/shared/texts';
import { arrives, dotAt, LINE, RADIUS, SIZE, touches, type Dot, type Game } from '../logic/engine';
import { TEXTS } from '../texts';

/** What the glass shows: a part of the board this wide. */
const GLASS = 26;

/** Keeps a line on the paper, also when the finger leaves it. */
const inside = ({ x, y }: Point): Point => ({
  x: Math.min(SIZE - LINE, Math.max(LINE, x)),
  y: Math.min(SIZE - LINE, Math.max(LINE, y)),
});

interface DrawBoardProps {
  game: Game;
  /** The last line that touched something, still to be seen for a moment. */
  failed: Point[] | null;
  /** False while nobody may draw. */
  open: boolean;
  onJoin: (from: Dot, points: Point[]) => void;
  onTouch: (points: Point[]) => void;
}

/** The board. A finger draws from a number to its twin; a small magnifying glass shows what is under the finger. */
export function DrawBoard({ game, failed, open, onJoin, onTouch }: DrawBoardProps) {
  const { s, num } = useGameTexts(TEXTS);
  const [points, setPoints] = useState<Point[]>([]);
  const [from, setFrom] = useState<number | null>(null);
  // several moves can arrive before the next drawing
  const stroke = useRef<{ from: Dot; points: Point[] } | null>(null);
  const color = PLAYER_COLORS[game.turn];
  const finger = points.at(-1);

  const stop = () => {
    stroke.current = null;
    setPoints([]);
    setFrom(null);
  };
  const start = (e: React.PointerEvent) => {
    const p = pointOf(e, SIZE);
    const dot = open && !stroke.current ? dotAt(game, p) : undefined;
    if (!dot) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    stroke.current = { from: dot, points: [{ x: dot.x, y: dot.y }] };
    setPoints(stroke.current.points);
    setFrom(dot.n);
  };
  const move = (e: React.PointerEvent) => {
    const now = stroke.current;
    if (!now) return;
    const p = inside(pointOf(e, SIZE));
    const before = now.points[now.points.length - 1];
    if (Math.hypot(p.x - before.x, p.y - before.y) < 0.7) return;
    now.points = [...now.points, p];
    if (touches(game, now.from.n, before, p)) {
      stop();
      onTouch(now.points);
    } else if (arrives(game, now.from, p)) {
      stop();
      onJoin(now.from, now.points);
    } else setPoints(now.points);
  };

  const picture = (
    <>
      <rect width={SIZE} height={SIZE} rx="4" fill="#fff" />
      {game.lines.map((line) => (
        <path key={line.n} d={pathOf(line.points)} stroke={PLAYER_COLORS[line.player]} />
      ))}
      {failed && <path d={pathOf(failed)} stroke="#b3262b" strokeDasharray="2 2" />}
      <path d={pathOf(points)} stroke={color} />
      {game.dots.map((dot, i) => {
        const owner = game.lines.find((line) => line.n === dot.n)?.player;
        const fill = owner !== undefined ? PLAYER_COLORS[owner] : dot.n === from ? '#f3cf6b' : '#eef3f9';
        return (
          <g key={i} transform={`translate(${dot.x.toFixed(2)} ${dot.y.toFixed(2)})`}>
            <circle r={RADIUS - 0.3} fill={fill} stroke={owner === undefined ? '#17203a' : fill} strokeWidth="0.6" />
            <text
              textAnchor="middle"
              dy="0.35em"
              fontSize="4.6"
              fontWeight="800"
              fill={owner === undefined ? '#17203a' : '#fff'}
              stroke="none"
            >
              {num(dot.n)}
            </text>
          </g>
        );
      })}
    </>
  );
  const lineStyle = { fill: 'none', strokeWidth: LINE, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <div
      className="relative mx-auto aspect-square max-h-full max-w-full rounded-2xl shadow-lg"
      style={{ width: 'min(100cqw, 100cqh)' }}
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={s.boardLabel}
        className="block h-full w-full touch-none rounded-2xl select-none"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        {...lineStyle}
      >
        {picture}
      </svg>
      {finger && (
        // in the upper corner away from the finger
        <svg
          viewBox={`${finger.x - GLASS / 2} ${finger.y - GLASS / 2} ${GLASS} ${GLASS}`}
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 h-[34%] w-[34%] rounded-full border-4 border-ink bg-table shadow-xl ${finger.x > SIZE / 2 ? 'left-1' : 'right-1'}`}
          {...lineStyle}
        >
          {picture}
          <circle cx={finger.x} cy={finger.y} r="0.9" fill={color} />
        </svg>
      )}
    </div>
  );
}
