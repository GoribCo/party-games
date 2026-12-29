'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GAMES } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';

const MOST_PLAYERS = Math.max(...GAMES.map((g) => g.players.max));

const suits = ({ players, computer }: GameInfo, people: number) =>
  (players.min <= people && people <= players.max) || (people === 1 && computer === true);

/** Three per row. When the last row would have gaps, the first games are wider instead. */
function span(index: number, count: number) {
  const extra = count % 3;
  if (extra === 1 && index === 0) return 'lg:col-span-6 lg:[--shape:21/9]';
  if (extra === 2 && index < 2) return 'lg:col-span-3 lg:[--shape:3/2]';
  return 'lg:col-span-2';
}

export function Catalogue() {
  const [people, setPeople] = useState<number | null>(null);
  const { t, num } = useText();
  const shown = GAMES.filter((game) => people === null || suits(game, people));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl in-lang-indic:tracking-normal">{t('games')}</h2>
        <fieldset className="max-sm:w-full">
          <legend className="mb-1 text-lg text-dim">{t('people')}</legend>
          <div className="-mx-2 flex max-sm:justify-between">
            {[null, ...Array.from({ length: MOST_PLAYERS }, (_, i) => i + 1)].map((n) => (
              <label
                key={n ?? 'any'}
                className="relative grid h-12 min-w-[min(2.5rem,11vw)] cursor-pointer place-items-center rounded-md px-2 pb-1 text-xl text-dim tabular-nums after:absolute after:bottom-1 after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-coral after:transition-transform hover:text-ink has-checked:font-semibold has-checked:text-ink has-checked:after:scale-100 has-focus-visible:outline-2 sm:min-w-12"
              >
                <input type="radio" name="people" className="sr-only" checked={people === n} onChange={() => setPeople(n)} />
                {n ? num(n) : t('any')}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="sr-only" aria-live="polite">
        {t('shown', { n: shown.length })}
      </p>
      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:mt-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-y-14">
        {shown.map((game, i) => (
          <li key={game.slug} className={span(i, shown.length)}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </>
  );
}

function GameCard({ game }: { game: GameInfo }) {
  const { lang, t, game: texts } = useText();
  const { name, about, players } = texts(game);
  return (
    <article className="group relative">
      <div className="aspect-(--shape,4/3) overflow-hidden rounded-lg bg-tint">
        <img
          src={`${BASE_PATH}/games/${game.slug}.webp`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-[1.75rem] leading-tight font-medium tracking-[-0.025em] in-lang-indic:tracking-normal">
          {/* the link covers the whole card */}
          <Link href={`/${game.slug}/`} className="after:absolute after:inset-0 after:rounded-lg">
            {name}
          </Link>
          {lang !== 'bn' && (
            <span lang="bn" className="ml-2.5 text-lg font-normal tracking-normal text-dim">
              {game.bangla}
            </span>
          )}
        </h3>
        <span
          aria-hidden="true"
          className="grid min-h-9 shrink-0 place-items-center rounded-full border border-ink/25 px-4 font-medium transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
        >
          {t('play')}
        </span>
      </div>
      <p className="mt-1.5 max-w-[44ch] text-[1.0625rem] text-dim">{about}</p>
      <p className="mt-1.5 text-[0.9375rem] font-medium">{players}</p>
    </article>
  );
}
