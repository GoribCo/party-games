'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, CircleHelp, Maximize, Minimize, X } from 'lucide-react';
import { findGame, type GameSlug } from '@/games/catalogue';
import { GAME_COMPONENTS } from '@/games/components';
import { rememberPlayed } from '@/games/myGames';
import { GameBarContext } from '@/games/shared/flow/GameActions';
import { useFullScreen } from '@/games/shared/flow/fullScreen';
import { useText } from '@/i18n/settings';
import { MuteButton } from './MuteButton';
import { SettingsMenu } from './SettingsMenu';

const barButton =
  'flex h-10 items-center gap-2 rounded-lg px-2.5 max-sm:px-1.5 text-[0.9375rem] font-medium hover:bg-white/10';

/** The bar every game shares, with the game filling the screen under it. */
export function GamePage({ slug }: { slug: GameSlug }) {
  const { t, game: texts } = useText();
  const game = texts(findGame(slug)!);
  const Game = GAME_COMPONENTS[slug];
  const rules = useRef<HTMLDialogElement>(null);
  const [bar, setBar] = useState<HTMLElement | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const barContext = useMemo(() => ({ bar, setUnsaved, onPlay: () => rememberPlayed(slug) }), [bar, slug]);

  const fullScreen = useFullScreen();

  const leave = (e: React.MouseEvent) => {
    if (unsaved && !window.confirm(t('leave'))) e.preventDefault();
  };

  return (
    <div className="game-page bg-navy">
      <header
        data-game-bar
        className="flex h-(--bar) items-center gap-1 px-2 max-sm:gap-0 max-[22rem]:px-1 font-site text-white"
      >
        <Link href="/" onClick={leave} className={barButton}>
          <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
          <span className="max-sm:sr-only">{t('allGames')}</span>
        </Link>
        <h1 className="mr-auto truncate text-base font-semibold max-[22rem]:text-sm sm:ml-2 sm:text-lg">{game.name}</h1>
        <div ref={setBar} className="flex items-center gap-1" />
        <button type="button" onClick={() => rules.current?.showModal()} className={barButton}>
          <CircleHelp className="h-4.5 w-4.5" aria-hidden="true" />
          <span className="max-sm:sr-only">{t('howToPlay')}</span>
        </button>

        {fullScreen.possible && (
          <button
            type="button"
            onClick={fullScreen.toggle}
            aria-label={t('fullScreen')}
            aria-pressed={fullScreen.on}
            title={t('fullScreen')}
            className={barButton}
          >
            {fullScreen.on ? (
              <Minimize className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Maximize className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        )}
        <MuteButton className={barButton} />
        <SettingsMenu inGame />

        <dialog
          ref={rules}
          aria-labelledby="rules-title"
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto w-[min(34rem,100vw-2rem)] rounded-xl bg-paper text-ink site-theme backdrop:bg-black/60"
        >
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="rules-title" className="text-2xl font-semibold tracking-tight">
                {t('howToPlay')}: {game.name}
              </h2>
              <button
                type="button"
                onClick={() => rules.current?.close()}
                aria-label={t('close')}
                className="-mt-1 -mr-2 rounded-lg p-2 hover:bg-tint"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 font-medium text-dim">{game.players}</p>
            <ol className="mt-5 list-decimal space-y-2 pl-5 text-[1.0625rem]">
              {game.rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ol>
          </div>
        </dialog>
      </header>

      <main className="min-h-(--screen) font-sans">
        <GameBarContext value={barContext}>
          <Game />
        </GameBarContext>
      </main>
    </div>
  );
}
