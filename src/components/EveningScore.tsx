import { Trophy } from 'lucide-react';
import { clearEvening, useEvening } from '@/games/shared/evening';
import { useText } from '@/i18n/settings';

/** Who has won how often this evening. Nothing before the first game with a winner. */
export function EveningScore() {
  const scores = useEvening();
  const { t, num } = useText();
  if (scores.length === 0) return null;
  return (
    <section aria-labelledby="evening" className="mt-4 animate-rise rounded-2xl bg-tint px-4 pt-2 pb-3.5">
      <div className="flex items-center justify-between gap-3">
        <h2 id="evening" className="flex items-center gap-2 font-semibold">
          <Trophy className="h-4.5 w-4.5 shrink-0 text-accent" aria-hidden="true" /> {t('evening')}
        </h2>
        <button
          type="button"
          onClick={() => window.confirm(t('startOverAsk')) && clearEvening()}
          className="min-h-11 font-semibold underline underline-offset-4"
        >
          {t('startOver')}
        </button>
      </div>
      <ol className="flex flex-wrap gap-2">
        {scores.map(({ name, seat, wins }) => (
          <li key={name || seat} className="flex max-w-full items-center gap-2 rounded-full bg-paper py-1 pr-1 pl-3.5">
            <span className="truncate">{name || t('playerN', { n: seat + 1 })}</span>
            <span className="grid h-7 min-w-7 place-items-center rounded-full bg-ink px-2 font-bold text-paper tabular-nums">
              <span aria-hidden="true">{num(wins)}</span>
              <span className="sr-only">{t('gamesWon', { n: wins })}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
