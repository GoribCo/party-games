import { useGameTexts } from '@/games/shared/texts';
import { TRIES, type Row } from '../logic/engine';
import type { Mark } from '../logic/letters';
import { TEXTS } from '../texts';

/** All tries, one row each. Each mark has a shape of its own besides its color. */
export function Rows({ rows, length }: { rows: Row[]; length: number }) {
  const { s } = useGameTexts(TEXTS);
  return (
    <div className="word-room">
      <ol className="word-rows" style={{ '--letters': length } as React.CSSProperties}>
        {Array.from({ length: TRIES }, (_, r) => (
          <li key={r} className="word-row" aria-hidden={r >= rows.length}>
            {Array.from({ length }, (_, i) => {
              const mark = rows[r]?.marks[i];
              const letter = rows[r]?.letters[i];
              return (
                <span
                  key={i}
                  className={`word-cell ${mark ? `word-${mark}` : ''}`}
                  style={{ animationDelay: `${i * 90}ms` }}
                  role="img"
                  aria-label={mark ? `${letter}: ${s.marks[mark]}` : ''}
                >
                  {letter}
                </span>
              );
            })}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What the marks mean. */
export function Legend({ marks }: { marks: Mark[] }) {
  const { s } = useGameTexts(TEXTS);
  return (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-semibold text-dim">
      {marks.map((mark) => (
        <li key={mark} className="flex items-center gap-1.5">
          <span className={`word-cell word-sample word-${mark}`} aria-hidden="true" /> {s.marks[mark]}
        </li>
      ))}
    </ul>
  );
}
