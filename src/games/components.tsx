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
  'dice-race': dynamic(() => import('./dice-race/Game'), { ssr: false, loading }),
  jutai: dynamic(() => import('./jutai/Game'), { ssr: false, loading }),
  'lucky-ludu': dynamic(() => import('./lucky-ludu/Game'), { ssr: false, loading }),
};
