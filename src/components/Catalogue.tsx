'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GAMES } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';

const MOST_PLAYERS = Math.max(...GAMES.map((g) => g.players.max));

/** The fewest people a game needs; the computer can be the second player. */
const fewest = ({ players, computer }: GameInfo) => (computer ? 1 : players.min);

/** The list of games. On wide screens a large picture beside it shows the game being pointed at. */
export function Catalogue() {
  const [people, setPeople] = useState<number | null>(null);
  const [pointed, setPointed] = useState<string>(GAMES[0].slug);
  const { lang, t, num, game: texts } = useText();
  const shown = GAMES.filter((g) => people === null || (fewest(g) <= people && people <= g.players.max));
  const active = shown.find((g) => g.slug === pointed) ?? shown[0];

  return (
    <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,min(47%,38.75rem))] lg:gap-14 xl:gap-20">
      <div className="flex flex-col">
        <h1 className="max-w-[21em] text-xl leading-[1.3] tracking-[-0.01em] text-balance lg:mt-4 lg:text-[1.65rem] in-lang-indic:leading-normal in-lang-indic:tracking-normal">
          {t('headline')}
        </h1>
        <fieldset className="mt-4 mb-3">
          <legend className="text-dim sm:float-left sm:mr-3 sm:flex sm:h-11 sm:items-center">{t('people')}</legend>
          <div className="flex max-sm:justify-between">
            {[null, ...Array.from({ length: MOST_PLAYERS }, (_, i) => i + 1)].map((n) => (
              <label
                key={n ?? 'any'}
                className="relative grid h-11 min-w-[min(2.5rem,11vw)] cursor-pointer place-items-center rounded-md px-2 text-lg text-dim tabular-nums after:absolute after:bottom-0.5 after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-coral after:transition-transform hover:text-ink has-checked:font-semibold has-checked:text-ink has-checked:after:scale-100 has-focus-visible:outline-2 max-lg:rounded-full max-lg:after:hidden max-lg:has-checked:bg-ink max-lg:has-checked:text-paper"
              >
                <input type="radio" name="people" className="sr-only" checked={people === n} onChange={() => setPeople(n)} />
                {n ? num(n) : t('any')}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="sr-only" aria-live="polite">
          {t('shown', { n: shown.length })}
        </p>

        <ul className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-3 lg:mt-auto">
          {shown.map((game, i) => {
            const { name, about } = texts(game);
            const { max } = game.players;
            // two tiles in a row; with an odd number the first one is wide
            const wide = i === 0 && shown.length % 2 === 1;
            return (
              <li key={game.slug} className={`lg:border-t lg:border-line ${wide ? 'max-lg:col-span-2' : ''}`}>
                <Link
                  href={`/${game.slug}/`}
                  onPointerEnter={() => setPointed(game.slug)}
                  onFocus={() => setPointed(game.slug)}
                  className={`max-lg:block max-lg:h-full max-lg:overflow-hidden max-lg:rounded-2xl max-lg:bg-tint max-lg:transition-transform max-lg:active:scale-[0.97] lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-baseline lg:gap-6 lg:pt-2 lg:pb-1.5 lg:transition-colors ${
                    game === active ? '' : 'lg:text-dim'
                  }`}
                >
                  <span className={`block lg:hidden ${wide ? 'aspect-[5/2]' : 'aspect-[4/3]'}`}>
                    <img src={`${BASE_PATH}/games/${game.slug}.webp`} alt="" className="h-full w-full object-cover object-[50%_38%]" />
                  </span>
                  <span
                    className={`text-xl leading-tight font-semibold tracking-[-0.02em] max-lg:block max-lg:px-3.5 max-lg:pt-2.5 lg:text-[clamp(2.85rem,4.8vw,4.3rem)] lg:leading-[1.12] lg:font-normal lg:tracking-[-0.045em] in-lang-indic:tracking-normal lg:in-lang-indic:text-[clamp(2.35rem,3.9vw,3.5rem)] lg:in-lang-indic:leading-[1.35] ${
                      game === active ? '' : 'lg:opacity-75'
                    }`}
                  >
                    {name}
                    {lang !== 'bn' && (
                      <span lang="bn" className={`ml-[0.35em] text-[0.8em] font-normal tracking-normal max-lg:text-dim lg:text-[0.42em] ${wide ? 'inline-block' : 'hidden'} lg:hidden xl:inline-block`}>
                        {game.bangla}
                      </span>
                    )}
                  </span>
                  <span className="max-lg:block max-lg:px-3.5 max-lg:pb-3 max-lg:text-[0.9375rem] max-lg:text-dim lg:text-right">
                    {max === 1 ? t('onePlayer') : t('players', { min: fewest(game), max })}
                  </span>
                  <span className="sr-only">{about}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* the same link again for the mouse, so it is hidden from keyboards and screen readers */}
      <Link
        href={`/${active.slug}/`}
        tabIndex={-1}
        aria-hidden="true"
        className="picture group relative isolate flex min-h-[37rem] flex-col justify-end overflow-hidden rounded-lg max-lg:hidden"
      >
        {GAMES.map((g) => (
          <img
            key={g.slug}
            src={`${BASE_PATH}/games/${g.slug}-tall.webp`}
            alt=""
            loading="lazy"
            className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${g === active ? '' : 'opacity-0'}`}
          />
        ))}
        <span className="flex items-end justify-between gap-8 p-7">
          <span className="max-w-[33ch] text-xl leading-snug text-balance in-lang-indic:leading-normal">{texts(active).about}</span>
          <span className="shrink-0 rounded-full bg-ink px-7 py-3 text-lg font-semibold text-paper transition-opacity group-hover:opacity-90">
            {t('play')}
          </span>
        </span>
      </Link>
    </div>
  );
}
