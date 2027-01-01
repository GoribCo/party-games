import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';

const LETTERS = [...'BINGO'];

interface CardProps {
  player: number;
  name: string;
  numbers: number[];
  called: number[];
  /** Full lines, as squares. */
  lines: number[][];
  /** The board of somebody who is waiting. */
  small?: boolean;
  /** Set while this player may call a number. */
  onCall?: (n: number) => void;
}

/** One player's board. Above it a letter lights up for every full line. */
export function Card({ player, name, numbers, called, lines, small = false, onCall }: CardProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const inLine = new Set(lines.flat());
  return (
    <section
      className={`bingo-room ${small ? 'bingo-small' : ''}`}
      aria-label={fill(s.boardOf, { name })}
      style={{ '--player': PLAYER_COLORS[player] } as React.CSSProperties}
    >
      <div className="bingo-card">
        {LETTERS.map((letter, i) => (
          <span key={letter} className={`bingo-letter ${i < lines.length ? 'bingo-lit' : ''}`} aria-hidden="true">
            {letter}
          </span>
        ))}
        {numbers.map((n, square) => {
          const done = called.includes(n);
          const look = `bingo-number ${done ? 'bingo-done' : ''} ${inLine.has(square) ? 'bingo-line' : ''} ${n === called.at(-1) ? 'bingo-latest' : ''}`;
          return onCall && !done ? (
            <button key={n} onClick={() => onCall(n)} className={look}>
              {num(n)}
            </button>
          ) : (
            <span key={n} className={look}>
              {num(n)}
            </span>
          );
        })}
      </div>
    </section>
  );
}
