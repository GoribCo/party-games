import { useGameTexts } from '@/games/shared/texts';
import { cardFor } from '../logic/engine';
import { TEXTS } from '../texts';

interface ColumnProps {
  board: boolean[];
  /** The place filled last. */
  last: number | null;
  wrong: { place: number; times: number } | null;
  /** Set while this player has a card to place. */
  onPut?: (place: number) => void;
}

/** One player's numbers in the middle, with a place before and after each. */
export function Column({ board, last, wrong, onPut }: ColumnProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const place = (p: number) => {
    const n = Math.floor(p / 2) + 1;
    if (board[p])
      return (
        <span className={`ba-cell ba-filled ${p === last ? 'ba-last' : ''}`}>
          <span className="fit-number">{num(cardFor(p))}</span>
        </span>
      );
    return (
      <button
        key={`${p}-${wrong?.place === p ? wrong.times : 0}`}
        disabled={!onPut}
        onClick={() => onPut?.(p)}
        className={`ba-cell ba-free ${wrong?.place === p ? 'shake-no ba-wrong' : ''}`}
        aria-label={fill(p % 2 === 0 ? s.placeBefore : s.placeAfter, { n })}
      />
    );
  };
  return (
    <div className="fit-room">
      <ol className="fit-grid ba-grid" style={{ '--columns': 3, '--rows': board.length / 2 } as React.CSSProperties}>
        {Array.from({ length: board.length / 2 }, (_, i) => (
          <li key={i} className="contents">
            {place(i * 2)}
            <span className="ba-cell ba-number">
              <span className="fit-number">{num(i + 1)}</span>
            </span>
            {place(i * 2 + 1)}
          </li>
        ))}
      </ol>
    </div>
  );
}
