import { useGameTexts } from '@/games/shared/texts';
import type { Guess } from '../logic/engine';
import { TEXTS } from '../texts';

/** A full dot: right place. A ring: right digit in another place. */
export const Mark = ({ kind }: { kind: 'place' | 'other' }) => (
  <i className={`guess-mark guess-${kind}`} aria-hidden="true" />
);

/** What one player has tried, the newest first. */
export function Guesses({ guesses, color, title }: { guesses: Guess[]; color: string; title: string }) {
  const { s, num, fill } = useGameTexts(TEXTS);
  return (
    <section className="flex min-h-0 min-w-0 flex-col rounded-2xl bg-table p-2" aria-label={title}>
      <h3 className="truncate px-1 pb-1.5 text-sm font-extrabold" style={{ boxShadow: `0 2px 0 ${color}` }}>
        {title}
      </h3>
      {/* the list can get the keyboard, so that it scrolls without touch */}
      <ol className="mt-2 min-h-0 flex-1 overflow-y-auto overscroll-contain" tabIndex={0} aria-label={title}>
        {guesses
          .map(({ number, places, others }, i) => (
            <li
              key={i}
              className="mb-1 flex items-center gap-1.5 rounded-lg bg-white/70 px-2 py-1 text-navy"
              aria-label={`${[...number].map((d) => num(+d)).join(' ')}: ${fill(s.result, { places, others })}`}
            >
              <span className="min-w-0 flex-1 font-display text-lg leading-tight font-bold tracking-widest tabular-nums">
                {[...number].map((d) => num(+d)).join('')}
              </span>
              <span className="flex items-center gap-1 text-sm font-extrabold tabular-nums">
                {num(places)}
                <Mark kind="place" />
                <span className="ml-1">{num(others)}</span>
                <Mark kind="other" />
              </span>
            </li>
          ))
          .reverse()}
      </ol>
    </section>
  );
}
