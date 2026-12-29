'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GAMES } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';

const MOST_PLAYERS = Math.max(...GAMES.map((g) => g.players.max));

/** Three per row. When the last row would have gaps, the first games are wider instead. */
function span(index: number, count: number) {
  const extra = count % 3;
  if (extra === 1 && index === 0) return 'lg:col-span-6';
  if (extra === 2 && index < 2) return 'lg:col-span-3';
  return 'lg:col-span-2';
}

export function Catalogue() {
  const [people, setPeople] = useState<number | null>(null);
  const shown = GAMES.filter(({ players }) => people === null || (players.min <= people && people <= players.max));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <h1 className="max-w-[14ch] text-[clamp(2.5rem,1.4rem+3.6vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.025em]">
          Free games for one phone
        </h1>
        <fieldset>
          <legend className="mb-2.5 text-lg font-semibold">How many are playing?</legend>
          <div className="flex gap-1 sm:gap-1.5">
            {[null, ...Array.from({ length: MOST_PLAYERS }, (_, i) => i + 1)].map((n) => (
              <label
                key={n ?? 'any'}
                className="grid h-11 min-w-10 cursor-pointer place-items-center rounded-lg border border-line px-2 sm:min-w-11 text-lg font-semibold tabular-nums hover:border-ink has-checked:border-marigold has-checked:bg-marigold has-checked:text-navy has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input type="radio" name="people" className="sr-only" checked={people === n} onChange={() => setPeople(n)} />
                {n ?? 'Any'}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'game' : 'games'}
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-6">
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
  const { Cover } = game;
  return (
    <article className="group relative">
      <div className="h-52 overflow-hidden rounded-lg sm:h-60" style={{ background: game.colour }}>
        <Cover />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl leading-tight font-semibold tracking-tight">
            {/* the link covers the whole card */}
            <Link href={`/${game.slug}/`} className="group-hover:underline after:absolute after:inset-0 after:rounded-lg">
              {game.name}
            </Link>
            {game.bangla && (
              <span lang="bn" className="ml-2.5 text-xl font-medium text-dim">
                {game.bangla}
              </span>
            )}
          </h2>
          <p className="mt-1.5 max-w-[46ch] text-dim">{game.about}</p>
          <p className="mt-1.5 text-[0.9375rem] font-medium">{game.playersLabel}</p>
        </div>
        <span
          aria-hidden="true"
          className="grid min-h-10 shrink-0 place-items-center rounded-lg bg-marigold px-4 font-semibold text-navy group-hover:bg-[#f0ae00]"
        >
          Play
        </span>
      </div>
    </article>
  );
}
