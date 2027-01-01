'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { T } from '@/i18n/T';
import type { GameSlug } from './catalogue';

const loading = () => (
  <p className="grid min-h-(--screen) place-items-center text-white/70">
    <T k="loading" />
  </p>
);

// Each game is its own download and runs only in the browser, so it can use localStorage, sound and so on freely.
// next/dynamic needs these options written out for every game.
export const GAME_COMPONENTS: Record<GameSlug, ComponentType> = {
  'before-and-after': dynamic(() => import('./before-and-after/Game'), { ssr: false, loading }),
  bingo: dynamic(() => import('./bingo/Game'), { ssr: false, loading }),
  'biskut-box': dynamic(() => import('./biskut-box/Game'), { ssr: false, loading }),
  'black-hole': dynamic(() => import('./black-hole/Game'), { ssr: false, loading }),
  bluff: dynamic(() => import('./bluff/Game'), { ssr: false, loading }),
  butterflies: dynamic(() => import('./butterflies/Game'), { ssr: false, loading }),
  'cap-flick': dynamic(() => import('./cap-flick/Game'), { ssr: false, loading }),
  'chor-dakat': dynamic(() => import('./chor-dakat/Game'), { ssr: false, loading }),
  'circle-the-dots': dynamic(() => import('./circle-the-dots/Game'), { ssr: false, loading }),
  'color-code': dynamic(() => import('./color-code/Game'), { ssr: false, loading }),
  'color-it': dynamic(() => import('./color-it/Game'), { ssr: false, loading }),
  'color-numbers': dynamic(() => import('./color-numbers/Game'), { ssr: false, loading }),
  'connect-the-numbers': dynamic(() => import('./connect-the-numbers/Game'), { ssr: false, loading }),
  countdown: dynamic(() => import('./countdown/Game'), { ssr: false, loading }),
  'dice-race': dynamic(() => import('./dice-race/Game'), { ssr: false, loading }),
  'dice-rows': dynamic(() => import('./dice-rows/Game'), { ssr: false, loading }),
  'domino-chain': dynamic(() => import('./domino-chain/Game'), { ssr: false, loading }),
  'draw-and-remember': dynamic(() => import('./draw-and-remember/Game'), { ssr: false, loading }),
  'empty-your-hand': dynamic(() => import('./empty-your-hand/Game'), { ssr: false, loading }),
  'find-in-order': dynamic(() => import('./find-in-order/Game'), { ssr: false, loading }),
  'go-fish': dynamic(() => import('./go-fish/Game'), { ssr: false, loading }),
  'guess-my-number': dynamic(() => import('./guess-my-number/Game'), { ssr: false, loading }),
  'guess-the-word': dynamic(() => import('./guess-the-word/Game'), { ssr: false, loading }),
  'higher-card': dynamic(() => import('./higher-card/Game'), { ssr: false, loading }),
  'hot-potato': dynamic(() => import('./hot-potato/Game'), { ssr: false, loading }),
  'ink-fold': dynamic(() => import('./ink-fold/Game'), { ssr: false, loading }),
  jutai: dynamic(() => import('./jutai/Game'), { ssr: false, loading }),
  'l-game': dynamic(() => import('./l-game/Game'), { ssr: false, loading }),
  'left-or-right': dynamic(() => import('./left-or-right/Game'), { ssr: false, loading }),
  'lucky-ludu': dynamic(() => import('./lucky-ludu/Game'), { ssr: false, loading }),
  'make-seven': dynamic(() => import('./make-seven/Game'), { ssr: false, loading }),
  'make-ten': dynamic(() => import('./make-ten/Game'), { ssr: false, loading }),
  'match-the-dots': dynamic(() => import('./match-the-dots/Game'), { ssr: false, loading }),
  'matching-sides': dynamic(() => import('./matching-sides/Game'), { ssr: false, loading }),
  'maze-race': dynamic(() => import('./maze-race/Game'), { ssr: false, loading }),
  'number-hunt': dynamic(() => import('./number-hunt/Game'), { ssr: false, loading }),
  'number-tic-tac-toe': dynamic(() => import('./number-tic-tac-toe/Game'), { ssr: false, loading }),
  'number-tower': dynamic(() => import('./number-tower/Game'), { ssr: false, loading }),
  'odd-one-out': dynamic(() => import('./odd-one-out/Game'), { ssr: false, loading }),
  'odd-and-even': dynamic(() => import('./odd-and-even/Game'), { ssr: false, loading }),
  'plus-or-minus': dynamic(() => import('./plus-or-minus/Game'), { ssr: false, loading }),
  'poison-candy': dynamic(() => import('./poison-candy/Game'), { ssr: false, loading }),
  push: dynamic(() => import('./push/Game'), { ssr: false, loading }),
  'remember-the-pictures': dynamic(() => import('./remember-the-pictures/Game'), { ssr: false, loading }),
  'round-jump': dynamic(() => import('./round-jump/Game'), { ssr: false, loading }),
  'secret-code': dynamic(() => import('./secret-code/Game'), { ssr: false, loading }),
  'sholo-guti': dynamic(() => import('./sholo-guti/Game'), { ssr: false, loading }),
  'send-across': dynamic(() => import('./send-across/Game'), { ssr: false, loading }),
  'six-lanes': dynamic(() => import('./six-lanes/Game'), { ssr: false, loading }),
  'sliding-numbers': dynamic(() => import('./sliding-numbers/Game'), { ssr: false, loading }),
  'snowball-fight': dynamic(() => import('./snowball-fight/Game'), { ssr: false, loading }),
  'spider-web': dynamic(() => import('./spider-web/Game'), { ssr: false, loading }),
  'spiral-race': dynamic(() => import('./spiral-race/Game'), { ssr: false, loading }),
  'star-rows': dynamic(() => import('./star-rows/Game'), { ssr: false, loading }),
  'stop-or-roll': dynamic(() => import('./stop-or-roll/Game'), { ssr: false, loading }),
  'steal-the-pile': dynamic(() => import('./steal-the-pile/Game'), { ssr: false, loading }),
  'swap-sides': dynamic(() => import('./swap-sides/Game'), { ssr: false, loading }),
  'take-the-row': dynamic(() => import('./take-the-row/Game'), { ssr: false, loading }),
  'the-witch': dynamic(() => import('./the-witch/Game'), { ssr: false, loading }),
  'three-secret-cards': dynamic(() => import('./three-secret-cards/Game'), { ssr: false, loading }),
  triangles: dynamic(() => import('./triangles/Game'), { ssr: false, loading }),
  'tug-of-war': dynamic(() => import('./tug-of-war/Game'), { ssr: false, loading }),
  twelve: dynamic(() => import('./twelve/Game'), { ssr: false, loading }),
  'word-ladder': dynamic(() => import('./word-ladder/Game'), { ssr: false, loading }),
};
