import { useRef, useState } from 'react';
import type { Point } from '@/games/shared/logic/strokes';
import { useGameTexts } from '@/games/shared/texts';
import type { Pairs } from '../logic/engine';
import { TEXTS } from '../texts';
import { svgPoint } from './svgPoint';
import { DigitCard, DotCard, lineColor, Paint, Painted } from './Things';

type Side = 'left' | 'right';
interface Spot {
  side: Side;
  id: number;
}

const WIDTH = 100;
const X = { left: 16, right: 84 };
/** The end of a line, a little outside the thing. */
const END = { left: 29, right: 71 };

interface PairsBoardProps {
  rule: 'color' | 'count';
  board: Pairs;
  /** True when the two belong together. */
  onJoin: (left: number, right: number) => boolean;
}

/** Two columns. Things are joined by drawing a line, or by tapping one and then the other. */
export function PairsBoard({ rule, board, onJoin }: PairsBoardProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const svg = useRef<SVGSVGElement>(null);
  const [from, setFrom] = useState<Spot | null>(null);
  const [finger, setFinger] = useState<Point | null>(null);
  const [wrong, setWrong] = useState<{ spot: Spot; times: number } | null>(null);
  const step = Math.min(30, 118 / board.left.length);
  const height = step * board.left.length;
  const y = ({ side, id }: Spot) => (board[side].indexOf(id) + 0.5) * step;

  /** The free thing under the finger. */
  const spotAt = (p: Point): Spot | null => {
    const side = p.x < 36 ? 'left' : p.x > 64 ? 'right' : null;
    const id = side && board[side][Math.floor(p.y / step)];
    return side && id && !board.done.includes(id) ? { side, id } : null;
  };
  const same = (a: Spot | null, b: Spot | null) => a?.side === b?.side && a?.id === b?.id;
  /** Joins what was chosen with this one, or chooses this one. */
  const choose = (spot: Spot) => {
    if (!from || from.side === spot.side) return setFrom(same(from, spot) ? null : spot);
    const right = onJoin(from.side === 'left' ? from.id : spot.id, from.side === 'left' ? spot.id : from.id);
    setWrong(right ? null : { spot, times: (wrong?.times ?? 0) + 1 });
    setFrom(null);
  };

  const things: Spot[] = (['left', 'right'] as Side[]).flatMap((side) => board[side].map((id) => ({ side, id })));
  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${WIDTH} ${height}`}
      className="h-full w-full touch-none select-none"
      onPointerDown={(e) => {
        const spot = spotAt(svgPoint(svg.current!, e));
        if (!spot) return;
        svg.current!.setPointerCapture(e.pointerId);
        if (from && from.side !== spot.side) return choose(spot);
        setFrom(spot);
        setFinger(svgPoint(svg.current!, e));
      }}
      onPointerMove={(e) => finger && setFinger(svgPoint(svg.current!, e))}
      onPointerUp={(e) => {
        if (!finger) return;
        const spot = spotAt(svgPoint(svg.current!, e));
        setFinger(null);
        // on the same thing it was a tap, and the thing stays chosen
        if (spot && from && spot.side !== from.side) choose(spot);
        else if (!same(spot, from)) setFrom(null);
      }}
      onPointerCancel={() => {
        setFinger(null);
        setFrom(null);
      }}
    >
      {board.done.map((id) => (
        <path
          key={id}
          d={`M${END.left} ${y({ side: 'left', id })}L${END.right} ${y({ side: 'right', id })}`}
          stroke={lineColor(rule, id)}
          className="match-line"
        />
      ))}
      {from && finger && (
        <path
          d={`M${END[from.side]} ${y(from)}L${finger.x} ${finger.y}`}
          stroke={lineColor(rule, from.id)}
          className="match-line match-loose"
        />
      )}
      {things.map((spot) => {
        const { side, id } = spot;
        const done = board.done.includes(id);
        const name =
          rule === 'color'
            ? `${s.colors[id - 1]}, ${side === 'left' ? s.paint : s.objects[id - 1]}`
            : side === 'left'
              ? num(id)
              : fill(s.dots, { n: id });
        return (
          <g
            key={`${side}-${id}`}
            transform={`translate(${X[side]} ${y(spot)}) scale(${Math.min(1.15, step / 21)})`}
            role="button"
            tabIndex={done ? undefined : 0}
            aria-disabled={done}
            aria-pressed={same(from, spot)}
            aria-label={name}
            onKeyDown={(e) => {
              if (!done && (e.key === 'Enter' || e.key === ' ')) choose(spot);
            }}
            className="match-thing"
          >
            <g
              key={same(wrong?.spot ?? null, spot) ? wrong!.times : 0}
              className={`${same(wrong?.spot ?? null, spot) ? 'shake-no' : ''}`}
            >
              <circle
                r="12.5"
                className={`match-halo ${same(from, spot) ? 'match-chosen' : done ? 'match-done' : ''}`}
              />
              {rule === 'color' ? (
                side === 'left' ? (
                  <Paint id={id} />
                ) : (
                  <Painted id={id} />
                )
              ) : side === 'left' ? (
                <DigitCard text={num(id)} />
              ) : (
                <DotCard n={id} />
              )}
            </g>
            <circle cx={side === 'left' ? 11.5 : -11.5} r="1.7" className="match-end" />
          </g>
        );
      })}
    </svg>
  );
}
