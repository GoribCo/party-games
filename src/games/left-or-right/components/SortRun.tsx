import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { playSound, vibrate } from '@/games/shared/sound';
import { SUITS } from '@/games/shared/cards/suits';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { useGameTexts } from '@/games/shared/texts';
import { isOver, newGame, PENALTY, SEEN, sort, timeOf, type Piece, type Shape, type Side } from '../logic/engine';
import { TEXTS } from '../texts';

const Picture = ({
  shape,
  color = 'currentColor',
  className,
}: {
  shape: Shape;
  color?: string;
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden="true">
    {shape === 'circle' ? <circle cx="12" cy="12" r="11" /> : <rect x="2" y="2" width="20" height="20" rx="3" />}
  </svg>
);

/** One player sorts the whole row. The clock runs from the first moment on. */
export function SortRun({
  name,
  pieces,
  onDone,
}: {
  name: string;
  pieces: Piece[];
  onDone: (time: number, mistakes: number) => void;
}) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [game, setGame] = useState(() => newGame(pieces));
  const [now, setNow] = useState(0);
  const start = useRef(0);
  const { at, mistakes, last } = game;
  const piece = pieces[Math.min(at, pieces.length - 1)];
  const sides: Record<Side, Shape> = piece.changed
    ? { left: 'square', right: 'circle' }
    : { left: 'circle', right: 'square' };

  useEffect(() => {
    start.current = performance.now();
    const id = window.setInterval(() => setNow(performance.now() - start.current), 100);
    return () => window.clearInterval(id);
  }, []);

  const press = (side: Side) => {
    const next = sort(game, side);
    if (next === game) return;
    playSound(next.last!.good ? 'tap' : 'bad');
    vibrate(next.last!.good ? 10 : [40, 40, 40]);
    setGame(next);
    if (isOver(next)) onDone(timeOf(performance.now() - start.current, next.mistakes), next.mistakes);
  };
  // the arrow keys do the same as the buttons
  const keys = useRef(press);
  useEffect(() => {
    keys.current = press;
  });
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.repeat || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      e.preventDefault();
      keys.current(e.key === 'ArrowLeft' ? 'left' : 'right');
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, []);

  return (
    <div className={BOARD_SCREEN}>
      <div className="flex items-center justify-between gap-2 text-lg font-extrabold">
        <span className="truncate">{name}</span>
        <span className="tabular-nums" role="timer">
          {fill(s.seconds, { n: num(timeOf(now, mistakes) / 10) })}
        </span>
      </div>
      <Message title={count(s.toSort, pieces.length - at)} warn={last?.good === false}>
        {last?.good === false ? fill(s.wrong, { n: PENALTY }) : fill(s.nextPiece, { shape: s[piece.shape] })}
      </Message>
      <div className={BOARD_AREA}>
        <div className="board-table">
          <div className="fit-room">
            <div className="sort-queue">
              {pieces.slice(at, at + SEEN).map((p, i) => (
                <Picture key={at + i} shape={p.shape} color={SUITS[p.color].color} className="sort-piece" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-md gap-3 justify-self-center">
        {(['left', 'right'] as const).map((side) => (
          <button
            key={side}
            onPointerDown={() => press(side)}
            onClick={(e) => e.detail === 0 && press(side)}
            aria-label={fill(s[side], { shape: s[sides[side]] })}
            className={`sort-button ${piece.changed ? 'sort-changed' : ''}`}
          >
            <Picture shape={sides[side]} />
            {side === 'left' ? (
              <ArrowLeft className="h-5! w-5!" aria-hidden="true" />
            ) : (
              <ArrowRight className="h-5! w-5!" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
