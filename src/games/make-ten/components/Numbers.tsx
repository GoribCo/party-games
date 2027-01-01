import { useState } from 'react';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { COLUMNS, ROWS, tap, type Board } from '../logic/board';
import { TEXTS } from '../texts';

const WRONG_MS = 450;

interface NumbersProps {
  board: Board;
  color: string;
  hint?: number[];
  disabled?: boolean;
  onTen: (squares: number[]) => void;
}

/** The numbers. Two or three neighbours are tapped one after the other; what is not ten is let go again. */
export function Numbers({ board, color, hint = [], disabled, onTen }: NumbersProps) {
  const { num } = useGameTexts(TEXTS);
  const [chosen, setChosen] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const { run } = useDelay();

  const choose = (square: number) => {
    if (wrong) return;
    const next = tap(board, chosen, square);
    if (next.state === 'ten') {
      setChosen([]);
      return onTen(next.chosen);
    }
    setChosen(next.chosen);
    playSound(next.state === 'wrong' ? 'bad' : 'tap');
    if (next.state === 'open') return;
    vibrate([30, 60, 30]);
    setWrong(true);
    run(() => {
      setWrong(false);
      setChosen([]);
    }, WRONG_MS);
  };

  return (
    <div className="board-table">
      <div className="fit-room">
        <div
          className="ten-grid"
          style={{ '--player': color, '--across': COLUMNS, '--down': ROWS } as React.CSSProperties}
        >
          {board.map((n, square) =>
            n === null ? (
              <span key={square} className="ten-gone" />
            ) : (
              <button
                key={square}
                disabled={disabled}
                onClick={() => choose(square)}
                aria-pressed={chosen.includes(square)}
                className={`ten-number ${chosen.includes(square) ? `ten-chosen ${wrong ? 'ten-wrong shake-no' : ''}` : hint.includes(square) ? 'ten-hint' : ''}`}
              >
                {num(n)}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
