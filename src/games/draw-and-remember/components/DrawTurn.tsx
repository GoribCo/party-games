import { useEffect, useEffectEvent, useState } from 'react';
import { Check, Eraser } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN } from '@/games/shared/board/BoardParts';
import { pointOf } from '@/games/shared/logic/strokes';
import { useGameTexts } from '@/games/shared/texts';
import type { Drawing } from '../logic/engine';
import { TEXTS } from '../texts';
import { SIZE, Sketch } from './Sketch';

interface DrawTurnProps {
  word: string;
  /** Such as "3/8". */
  progress: string;
  seconds: number;
  onDone: (drawing: Drawing) => void;
}

/** One word to draw before the time is over. */
export function DrawTurn({ word, progress, seconds, onDone }: DrawTurnProps) {
  const { s, num } = useGameTexts(TEXTS);
  const [drawing, setDrawing] = useState<Drawing>([]);
  const [pressed, setPressed] = useState(false);
  const [left, setLeft] = useState(seconds);

  // when the time is over, whatever is on the paper counts
  const tick = useEffectEvent(() => (left > 1 ? setLeft(left - 1) : onDone(drawing)));
  useEffect(() => {
    const id = window.setTimeout(tick, 1000);
    return () => window.clearTimeout(id);
  }, [left]);

  return (
    <div className={BOARD_SCREEN}>
      <div className="grid gap-1.5">
        <div className="flex justify-between font-bold text-dim tabular-nums">
          <span>{progress}</span>
          <span role="timer" className={left <= 2 ? 'text-warn' : ''}>
            {num(left)}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-1000 ease-linear"
            style={{ width: `${((left - 1) / seconds) * 100}%` }}
          />
        </div>
      </div>
      <h2
        className="text-center font-display text-4xl leading-tight font-bold wrap-break-word sideways:self-center sideways:text-3xl"
        aria-live="assertive"
      >
        {word}
      </h2>
      <div className={BOARD_AREA}>
        <Sketch
          drawing={drawing}
          label={s.paper}
          className="touch-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setPressed(true);
            const point = pointOf(e, SIZE);
            setDrawing((lines) => [...lines, [point]]);
          }}
          onPointerMove={(e) => {
            if (!pressed) return;
            const point = pointOf(e, SIZE);
            setDrawing((lines) => lines.with(-1, [...lines[lines.length - 1], point]));
          }}
          onPointerUp={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
        />
      </div>
      <div className="mx-auto flex w-full max-w-md gap-3">
        <button
          onClick={() => setDrawing([])}
          disabled={pressed || drawing.length === 0}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/25 px-4 py-3 font-bold transition active:scale-95 disabled:opacity-40 sideways:py-2"
        >
          <Eraser className="h-5 w-5" aria-hidden="true" /> {s.erase}
        </button>
        <button
          onClick={() => onDone(drawing)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 font-bold text-paper transition active:scale-95 sideways:py-2"
        >
          <Check className="h-5 w-5" aria-hidden="true" /> {s.done}
        </button>
      </div>
    </div>
  );
}
