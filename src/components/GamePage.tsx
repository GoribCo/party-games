'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CircleHelp, X } from 'lucide-react';
import { findGame, gamePath, type GameSlug } from '@/games/catalogue';
import { GAME_COMPONENTS } from '@/games/components';
import { rememberPlayed } from '@/games/myGames';
import { GameBarContext, type BarStep } from '@/games/shared/flow/BarBack';
import { pauseGame } from '@/games/shared/clock';
import { useText } from '@/i18n/settings';
import { GameMenu } from './GameMenu';
import { LocalLink } from './LocalLink';
import { useBackGesture } from './useBackGesture';

const barButton = 'flex h-11 min-w-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/10';

/**
 * The bar every game shares, with the game filling the screen under it. During a game it has only Back, one step at a time,
 * and the menu.
 */
export function GamePage({ slug }: { slug: GameSlug }) {
  const { t, game: texts } = useText();
  const game = texts(findGame(slug)!);
  const Game = GAME_COMPONENTS[slug];
  const rules = useRef<HTMLDialogElement>(null);
  const showRules = () => rules.current?.showModal();
  const [step, setStep] = useState<BarStep | null>(null);
  const barContext = useMemo(() => ({ setStep, onPlay: () => rememberPlayed(slug) }), [slug]);

  /** The bar, and with it the menu and the rules. */
  const header = useRef<HTMLElement>(null);
  const main = useRef<HTMLElement>(null);
  const openPanel = () => header.current?.querySelector<HTMLDialogElement>('dialog[open]') ?? null;
  // the game stands still behind an open menu, and behind the rules
  useEffect(() => {
    const update = () => {
      const paused = openPanel() !== null;
      pauseGame(paused);
      main.current?.toggleAttribute('data-paused', paused);
    };
    const observer = new MutationObserver(update);
    observer.observe(header.current!, { subtree: true, attributeFilter: ['open'] });
    return () => {
      observer.disconnect();
      pauseGame(false);
    };
  }, []);

  const mayLeave = () => {
    if (!step?.unsaved) return true;
    pauseGame(true);
    const yes = window.confirm(t('leave'));
    pauseGame(openPanel() !== null);
    return yes;
  };
  useBackGesture(gamePath(slug), step, mayLeave, () => {
    const panel = openPanel();
    panel?.close();
    return panel !== null;
  });
  const back = (
    <>
      <ArrowLeft className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">{t(step ? 'back' : 'allGames')}</span>
    </>
  );

  return (
    <div className="game-page bg-navy">
      <header ref={header} data-game-bar className="flex h-(--bar) items-center gap-1 px-1.5 font-site text-white">
        {step ? (
          <button type="button" onClick={() => mayLeave() && step.back()} className={barButton}>
            {back}
          </button>
        ) : (
          <LocalLink href="/" className={barButton}>
            {back}
          </LocalLink>
        )}
        <h1 className="mr-auto truncate text-lg font-semibold">{game.name}</h1>
        {!step?.playing && (
          <button type="button" onClick={showRules} className={`${barButton} gap-2 px-2.5 font-medium`}>
            <CircleHelp className="h-5 w-5" aria-hidden="true" />
            <span className="max-[22rem]:sr-only">{t('howToPlay')}</span>
          </button>
        )}
        <GameMenu title={game.name} onRules={showRules} onLeave={(e) => mayLeave() || e.preventDefault()} />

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

      <main ref={main} className="min-h-(--screen) font-sans">
        <GameBarContext value={barContext}>
          <Game />
        </GameBarContext>
      </main>
    </div>
  );
}
