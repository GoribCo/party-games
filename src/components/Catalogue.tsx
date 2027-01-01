'use client';

import { useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { GAMES, fewestPlayers, gamePath } from '@/games/catalogue';
import { useFavorites } from '@/games/myGames';
import { matchesSearch } from '@/games/search';
import type { GameInfo } from '@/games/types';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { EveningScore } from './EveningScore';
import { FavoriteButton } from './FavoriteButton';
import { LastPlayed } from './LastPlayed';
import { LocalLink } from './LocalLink';

/** One tap each, named after the moment. Of the first three only one can be on; all others go together. */
const MOMENTS = {
  alone: (g) => fewestPlayers(g) === 1,
  forTwo: (g) => g.players.max === 2,
  group: (g) => g.players.max > 2,
  kids: (g) => g.level === 'easy' && g.age <= 6,
  learning: (g) => !!g.trains,
  brain: (g) => g.kinds.includes('brain'),
  luck: (g) => g.kinds.includes('luck'),
  fun: (g) => g.kinds.includes('fun'),
} satisfies Record<string, (game: GameInfo) => boolean>;
type Moment = keyof typeof MOMENTS;
const ALL_MOMENTS = Object.keys(MOMENTS) as Moment[];
const PEOPLE: readonly Moment[] = ['alone', 'forTwo', 'group'];

/** Turns one moment on or off. */
const toggle = (moments: readonly Moment[], moment: Moment) =>
  moments.includes(moment)
    ? moments.filter((m) => m !== moment)
    : [...moments.filter((m) => !(PEOPLE.includes(moment) && PEOPLE.includes(m))), moment];

/** Kept while the site is open, so that the list looks the same after a game. */
interface Choice {
  moments: readonly Moment[];
  onlyFavorites: boolean;
  query: string;
}
const EVERYTHING: Choice = { moments: [], onlyFavorites: false, query: '' };
let lastChoice = EVERYTHING;
const remember = (choice: Choice) => {
  lastChoice = choice;
};

const CHIP =
  'min-h-11 rounded-full px-4 transition enabled:active:scale-95 disabled:opacity-35 lg:text-lg aria-pressed:bg-ink aria-pressed:font-semibold aria-pressed:text-paper not-aria-pressed:bg-tint enabled:not-aria-pressed:hover:bg-line';

/** The list of games. On wide screens a large picture beside it shows the game being pointed at. */
export function Catalogue() {
  const [chosen, setChosen] = useState(() => lastChoice);
  const [pointed, setPointed] = useState<string>(GAMES[0].slug);
  const { lang, t, game: texts, players } = useText();
  const favorites = useFavorites();
  const choose = (change: Partial<Choice>) => {
    const next = { ...chosen, ...change };
    remember(next);
    setChosen(next);
  };
  const { moments, query } = chosen;
  // without any favorite left there is no button to switch this off
  const onlyFavorites = chosen.onlyFavorites && favorites.length > 0;
  const find = (change: Partial<Choice>) => {
    const next = { moments, onlyFavorites, query, ...change };
    return GAMES.filter(
      (g) =>
        next.moments.every((m) => MOMENTS[m](g)) &&
        (!next.onlyFavorites || favorites.includes(g.slug)) &&
        matchesSearch(g, next.query, texts(g).about)
    );
  };
  const shown = find({});
  const filtered = moments.length > 0 || onlyFavorites || query.trim() !== '';
  const suits = ({ level, age }: GameInfo) => t('suits', { level: t(level), age });
  const active = shown.find((g) => g.slug === pointed) ?? shown[0] ?? GAMES[0];

  return (
    <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,min(47%,38.75rem))] lg:gap-14 xl:gap-20">
      <div className="flex min-w-0 flex-col">
        <h1 className="max-w-[21em] text-xl leading-[1.3] tracking-[-0.01em] text-balance lg:mt-4 lg:text-[1.65rem] in-lang-indic:leading-normal in-lang-indic:tracking-normal">
          {t('headline')}
        </h1>
        <label className="mt-4 flex h-12 items-center gap-2.5 rounded-full border border-line bg-paper px-4 focus-within:border-accent focus-within:ring-1 focus-within:ring-accent lg:max-w-md">
          <Search className="h-5 w-5 shrink-0 text-dim" aria-hidden="true" />
          <input
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => choose({ query: e.target.value })}
            // the list is there already: Enter only puts the keyboard of the phone away
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            aria-label={t('search')}
            placeholder={t('search')}
            className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-dim"
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t('moment')}>
          {favorites.length > 0 && (
            <button
              aria-pressed={onlyFavorites}
              disabled={!onlyFavorites && find({ onlyFavorites: true }).length === 0}
              onClick={() => choose({ onlyFavorites: !onlyFavorites })}
              className={`${CHIP} flex items-center gap-1.5`}
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" /> {t('favorites')}
            </button>
          )}
          {ALL_MOMENTS.map((moment) => {
            const on = moments.includes(moment);
            const next = toggle(moments, moment);
            return (
              <button
                key={moment}
                aria-pressed={on}
                // a tap never ends at an empty list
                disabled={!on && find({ moments: next }).length === 0}
                onClick={() => choose({ moments: next })}
                className={CHIP}
              >
                {t(moment)}
              </button>
            );
          })}
        </div>
        {!filtered && (
          <>
            <EveningScore />
            <LastPlayed />
          </>
        )}
        <div className="flex min-h-11 items-center justify-between text-dim">
          <p aria-live="polite">{shown.length > 0 ? t('shown', { n: shown.length }) : t('noMatch')}</p>
          {filtered && (
            <button
              onClick={() => choose(EVERYTHING)}
              className="h-11 font-semibold text-ink underline underline-offset-4"
            >
              {t('seeAll')}
            </button>
          )}
        </div>

        <ul className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-3">
          {shown.map((game, i) => {
            const { name, about } = texts(game);
            // two tiles in a row; with an odd number the first one is wide
            const wide = i === 0 && shown.length % 2 === 1;
            return (
              <li
                key={game.slug}
                // one after the other, as far as the first screen shows them
                style={{ animationDelay: `${i < 8 ? i * 35 : 0}ms` }}
                className={`relative animate-rise lg:flex lg:items-center lg:gap-2 lg:border-t lg:border-line ${wide ? 'max-lg:col-span-2' : ''}`}
              >
                <LocalLink
                  href={gamePath(game.slug)}
                  onPointerEnter={() => setPointed(game.slug)}
                  onFocus={() => setPointed(game.slug)}
                  className={`max-lg:block max-lg:h-full max-lg:overflow-hidden max-lg:rounded-2xl max-lg:bg-tint max-lg:transition-transform max-lg:active:scale-[0.97] lg:grid lg:min-w-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-baseline lg:gap-6 lg:pt-2 lg:pb-1.5 lg:transition-colors ${
                    game === active ? '' : 'lg:text-dim'
                  }`}
                >
                  <span className={`block lg:hidden ${wide ? 'aspect-[5/2]' : 'aspect-[4/3]'}`}>
                    <img
                      src={`${BASE_PATH}/games/${game.slug}.webp`}
                      alt=""
                      className="h-full w-full object-cover object-[50%_38%]"
                    />
                  </span>
                  <span
                    className={`text-xl leading-tight font-semibold tracking-[-0.02em] max-lg:block max-lg:px-3.5 max-lg:pt-2.5 lg:text-[clamp(2rem,3vw,2.75rem)] lg:leading-[1.12] lg:font-normal lg:tracking-[-0.035em] in-lang-indic:tracking-normal lg:in-lang-indic:text-[clamp(1.75rem,2.6vw,2.4rem)] lg:in-lang-indic:leading-[1.35] ${
                      game === active ? '' : 'lg:opacity-75'
                    }`}
                  >
                    {name}
                    {lang !== 'bn' && (
                      <span
                        lang="bn"
                        className={`ml-[0.35em] text-[0.8em] font-normal tracking-normal max-lg:text-dim lg:text-[0.5em] ${wide ? 'inline-block' : 'hidden'} lg:hidden xl:inline-block`}
                      >
                        {game.bangla}
                      </span>
                    )}
                  </span>
                  <span className="max-lg:block max-lg:px-3.5 max-lg:pb-3 max-lg:text-[0.9375rem] max-lg:text-dim lg:text-right">
                    {players(fewestPlayers(game), game.players.max)}
                    <span className="block lg:hidden">{suits(game)}</span>
                  </span>
                  <span className="sr-only">{about}</span>
                </LocalLink>
                <FavoriteButton slug={game.slug} name={name} on={favorites.includes(game.slug)} />
              </li>
            );
          })}
        </ul>
      </div>

      {/* the same link again for the mouse, so it is hidden from keyboards and screen readers */}
      <LocalLink
        href={gamePath(active.slug)}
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
          <span className="max-w-[33ch] text-xl leading-snug text-balance in-lang-indic:leading-normal">
            {texts(active).about}
            <span className="mt-1.5 block text-base">{suits(active)}</span>
          </span>
          <span className="shrink-0 rounded-full bg-ink px-7 py-3 text-lg font-semibold text-paper transition-opacity group-hover:opacity-90">
            {t('play')}
          </span>
        </span>
      </LocalLink>
    </div>
  );
}
