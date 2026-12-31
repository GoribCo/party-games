'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GAMES } from '@/games/catalogue';
import { KINDS, type GameInfo, type Kind } from '@/games/types';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';

const PEOPLE = [null, ...Array.from({ length: Math.max(...GAMES.map((g) => g.players.max)) }, (_, i) => i + 1)];

/** The fewest people a game needs; the computer can be the second player. */
const fewest = ({ players, computer }: GameInfo) => (computer ? 1 : players.min);

interface Choice {
  /** Null for every kind. */
  kind: Kind | null;
  people: number | null;
}
const EVERYTHING: Choice = { kind: null, people: null };

/** Kept while the site is open, so that the list looks the same after a game. */
let lastChoice = EVERYTHING;

/** The list of games. On wide screens a large picture beside it shows the game being pointed at. */
export function Catalogue() {
  const [{ kind, people }, setChoice] = useState(() => lastChoice);
  const [pointed, setPointed] = useState<string>(GAMES[0].slug);
  const { lang, t, num, game: texts, players } = useText();
  const choose = (choice: Choice) => {
    lastChoice = choice;
    setChoice(choice);
  };
  const shown = GAMES.filter((g) => (kind === null || g.kinds.includes(kind)) && (people === null || (fewest(g) <= people && people <= g.players.max)));
  const active = shown.find((g) => g.slug === pointed) ?? shown.at(0);

  return (
    <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,min(47%,38.75rem))] lg:gap-14 xl:gap-20">
      <div className="flex flex-col">
        <h1 className="max-w-[21em] text-xl leading-[1.3] tracking-[-0.01em] text-balance lg:mt-4 lg:text-[1.65rem] in-lang-indic:leading-normal in-lang-indic:tracking-normal">
          {t('headline')}
        </h1>
        <div className="mt-3 mb-3 grid gap-1 lg:gap-0">
          <Filter name="kind" legend={t('kind')} quietLegend options={[null, ...KINDS]} value={kind} show={(k) => t(k ?? 'allKinds')} onChange={(k) => choose({ kind: k, people })} />
          <Filter name="people" legend={t('people')} options={PEOPLE} value={people} show={(n) => (n ? num(n) : t('any'))} onChange={(n) => choose({ kind, people: n })} />
        </div>
        <p className="sr-only" aria-live="polite">
          {t('shown', { n: shown.length })}
        </p>

        {!active && (
          <div className="grid justify-items-start gap-4 border-t border-line py-8 text-lg">
            <p>{t('noGames')}</p>
            <button onClick={() => choose(EVERYTHING)} className="rounded-full bg-ink px-6 py-3 font-semibold text-paper">
              {t('seeAll')}
            </button>
          </div>
        )}
        <ul className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-3">
          {shown.map((game, i) => {
            const { name, about } = texts(game);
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
                    className={`text-xl leading-tight font-semibold tracking-[-0.02em] max-lg:block max-lg:px-3.5 max-lg:pt-2.5 lg:text-[clamp(2rem,3vw,2.75rem)] lg:leading-[1.12] lg:font-normal lg:tracking-[-0.035em] in-lang-indic:tracking-normal lg:in-lang-indic:text-[clamp(1.75rem,2.6vw,2.4rem)] lg:in-lang-indic:leading-[1.35] ${
                      game === active ? '' : 'lg:opacity-75'
                    }`}
                  >
                    {name}
                    {lang !== 'bn' && (
                      <span lang="bn" className={`ml-[0.35em] text-[0.8em] font-normal tracking-normal max-lg:text-dim lg:text-[0.5em] ${wide ? 'inline-block' : 'hidden'} lg:hidden xl:inline-block`}>
                        {game.bangla}
                      </span>
                    )}
                  </span>
                  <span className="max-lg:block max-lg:px-3.5 max-lg:pb-3 max-lg:text-[0.9375rem] max-lg:text-dim lg:text-right">
                    {players(fewest(game), game.players.max)}
                  </span>
                  <span className="sr-only">{about}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* the same link again for the mouse, so it is hidden from keyboards and screen readers */}
      {active && (
      <Link
        href={`/${active.slug}/`}
        tabIndex={-1}
        aria-hidden="true"
        className="picture group relative isolate flex flex-col self-start lg:sticky lg:top-4 lg:h-[clamp(30rem,calc(100dvh-7rem),50rem)] justify-end overflow-hidden rounded-lg max-lg:hidden"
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
      )}
    </div>
  );
}

interface FilterProps<T extends string | number | null> {
  name: string;
  legend: string;
  /** Leaves the legend to screen readers on a phone, where the choices speak for themselves. */
  quietLegend?: boolean;
  options: readonly T[];
  value: T;
  show: (option: T) => string;
  onChange: (option: T) => void;
}

/** One row of choices above the list. */
function Filter<T extends string | number | null>({ name, legend, quietLegend = false, options, value, show, onChange }: FilterProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className={`text-dim sm:float-left sm:flex sm:h-11 sm:w-24 sm:items-center ${quietLegend ? 'max-sm:sr-only' : ''}`}>{legend}</legend>
      <div className="flex flex-wrap max-sm:justify-between">
        {options.map((option) => (
          <label
            key={option ?? 'all'}
            className="relative grid h-11 min-w-[min(2.5rem,11vw)] cursor-pointer place-items-center rounded-md px-2 text-lg text-dim tabular-nums after:absolute after:bottom-0.5 after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-coral after:transition-transform hover:text-ink has-checked:font-semibold has-checked:text-ink has-checked:after:scale-100 has-focus-visible:outline-2 max-lg:rounded-full max-lg:px-3 max-lg:after:hidden max-lg:has-checked:bg-ink max-lg:has-checked:text-paper max-sm:px-2 max-sm:text-base"
          >
            <input type="radio" name={name} className="sr-only" checked={value === option} onChange={() => onChange(option)} />
            {show(option)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
