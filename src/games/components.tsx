'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { T } from '@/i18n/T';
import type { GameSlug } from './catalogue';

const loading = () => <p className="grid min-h-(--screen) place-items-center text-white/70"><T k="loading" /></p>;

// Each game is its own download and runs only in the browser, so it can use localStorage, sound and so on freely.
// next/dynamic needs these options written out for every game.
export const GAME_COMPONENTS: Record<GameSlug, ComponentType> = {
  'biskut-box': dynamic(() => import('./biskut-box/Game'), { ssr: false, loading }),
  'cap-flick': dynamic(() => import('./cap-flick/Game'), { ssr: false, loading }),
  'chor-dakat': dynamic(() => import('./chor-dakat/Game'), { ssr: false, loading }),
  'connect-the-numbers': dynamic(() => import('./connect-the-numbers/Game'), { ssr: false, loading }),
  'dice-race': dynamic(() => import('./dice-race/Game'), { ssr: false, loading }),
  'draw-and-remember': dynamic(() => import('./draw-and-remember/Game'), { ssr: false, loading }),
  'empty-your-hand': dynamic(() => import('./empty-your-hand/Game'), { ssr: false, loading }),
  'empty-your-side': dynamic(() => import('./empty-your-side/Game'), { ssr: false, loading }),
  'find-in-order': dynamic(() => import('./find-in-order/Game'), { ssr: false, loading }),
  'guess-my-number': dynamic(() => import('./guess-my-number/Game'), { ssr: false, loading }),
  'guess-the-word': dynamic(() => import('./guess-the-word/Game'), { ssr: false, loading }),
  'ink-fold': dynamic(() => import('./ink-fold/Game'), { ssr: false, loading }),
  jutai: dynamic(() => import('./jutai/Game'), { ssr: false, loading }),
  'lucky-ludu': dynamic(() => import('./lucky-ludu/Game'), { ssr: false, loading }),
  'number-hunt': dynamic(() => import('./number-hunt/Game'), { ssr: false, loading }),
  'number-tic-tac-toe': dynamic(() => import('./number-tic-tac-toe/Game'), { ssr: false, loading }),
  'poison-candy': dynamic(() => import('./poison-candy/Game'), { ssr: false, loading }),
  push: dynamic(() => import('./push/Game'), { ssr: false, loading }),
  'remember-the-pictures': dynamic(() => import('./remember-the-pictures/Game'), { ssr: false, loading }),
  'spiral-race': dynamic(() => import('./spiral-race/Game'), { ssr: false, loading }),
  'swap-sides': dynamic(() => import('./swap-sides/Game'), { ssr: false, loading }),
};
