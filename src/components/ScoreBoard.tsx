'use client';

import { Trash2, Trophy } from 'lucide-react';
import { findGame, gamePath } from '@/games/catalogue';
import { clearScores, dayStart, noWinner, totals, useScores, type Finished } from '@/games/shared/scores';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { LocalLink } from './LocalLink';

/** Who has won how often in the last three days, and every game of these days. */
export function ScoreBoard() {
  const scores = useScores();
  const { t, lang, num, game: texts } = useText();

  const playerName = (name: string | null, seat: number) =>
    name === null ? t('computer') : name.trim() || t('playerN', { n: seat + 1 });
  const result = (game: Finished) => {
    const { players, winners } = game;
    // alone or against the computer, which has no seat in the list then
    if (players.length === 1 && winners.length === 0) return t('playedAlone');
    if (players.length === 1) return playerName(winners[0] === 0 ? players[0] : null, 0);
    return noWinner(game) ? t('noWinner') : winners.map((seat) => playerName(players[seat] ?? null, seat)).join(', ');
  };
  const dayName = (daysAgo: number) => {
    const name = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(-daysAgo, 'day');
    return name.charAt(0).toLocaleUpperCase(lang) + name.slice(1);
  };

  const games = scores?.games.filter(({ slug }) => findGame(slug)) ?? [];
  const people = totals(games);
  const days = [0, 1, 2]
    .map((ago) => {
      const [from, to] = [dayStart(scores?.today ?? 0, ago), dayStart(scores?.today ?? 0, ago - 1)];
      return { ago, games: games.filter(({ at }) => at >= from && at < to) };
    })
    .filter((day) => day.games.length > 0);

  return (
    <div className="max-w-[42rem] animate-rise">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-4xl leading-tight font-medium tracking-tight in-lang-indic:leading-normal in-lang-indic:tracking-normal">
          {t('score')}
        </h1>
        {games.length > 0 && (
          <button
            type="button"
            onClick={() => window.confirm(t('clearScoresAsk')) && clearScores()}
            className="flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-semibold transition-transform hover:border-ink active:scale-95 motion-reduce:transition-none"
          >
            <Trash2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" /> {t('clearScores')}
          </button>
        )}
      </div>
      <p className="mt-2 text-lg text-dim">{t('scoreAbout')}</p>

      {scores && games.length === 0 && (
        <div className="mt-8 rounded-2xl bg-tint px-5 py-8 text-center text-lg">
          <Trophy className="mx-auto h-10 w-10 text-accent" strokeWidth={1.6} aria-hidden="true" />
          <p className="mt-3 text-balance">{t('noScores')}</p>
          <LocalLink
            href="/"
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper transition-transform active:scale-95 motion-reduce:transition-none"
          >
            {t('allGames')}
          </LocalLink>
        </div>
      )}

      {people.length > 0 && (
        <table className="mt-6 w-full table-fixed overflow-hidden rounded-2xl bg-tint text-lg">
          <thead className="text-[0.9375rem] text-dim">
            <tr>
              <th scope="col" className="px-4 pt-3 pb-1 text-left font-medium">
                {t('player')}
              </th>
              <th scope="col" className="w-18 pt-3 pb-1 text-center font-medium sm:w-24">
                {t('won')}
              </th>
              <th scope="col" className="w-20 pt-3 pr-2 pb-1 text-center font-medium sm:w-24">
                {t('played')}
              </th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {people.map(({ name, seat, won, played }) => (
              <tr key={name || seat} className="border-t border-line">
                <th scope="row" className="px-4 py-3 text-left font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="min-w-0 wrap-break-word">{playerName(name, seat)}</span>
                    {won > 0 && won === people[0].won && (
                      <Trophy className="h-4.5 w-4.5 shrink-0 text-accent" aria-hidden="true" />
                    )}
                  </span>
                </th>
                <td className="text-center text-xl font-bold">{num(won)}</td>
                <td className="pr-2 text-center text-dim">{num(played)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {days.map((day) => (
        <section key={day.ago} aria-labelledby={`day-${day.ago}`} className="mt-8">
          <h2 id={`day-${day.ago}`} className="text-xl font-semibold">
            {dayName(day.ago)}
          </h2>
          <ul className="mt-2 divide-y divide-line">
            {day.games.map((game) => (
              <li key={`${game.at}-${game.slug}`}>
                <LocalLink href={gamePath(findGame(game.slug)!.slug)} className="flex items-center gap-3.5 py-3">
                  <img
                    src={`${BASE_PATH}/games/${game.slug}.webp`}
                    alt=""
                    className="h-14 w-18 shrink-0 rounded-xl object-cover object-[50%_38%]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-semibold">{texts(findGame(game.slug)!).name}</span>
                      <time dateTime={new Date(game.at).toISOString()} className="shrink-0 text-[0.9375rem] text-dim">
                        {new Date(game.at).toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' })}
                      </time>
                    </span>
                    <span className="flex items-center gap-1.5">
                      {(game.players.length === 1 ? game.winners.length > 0 : !noWinner(game)) && (
                        <>
                          <Trophy className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span className="sr-only">{t('won')}:</span>
                        </>
                      )}
                      <span className="truncate">{result(game)}</span>
                    </span>
                    {game.players.length > 1 && (
                      <span className="block truncate text-[0.9375rem] text-dim">
                        {game.players.map(playerName).join(', ')}
                      </span>
                    )}
                  </span>
                </LocalLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
