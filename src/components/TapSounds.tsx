'use client';

import { useEffect } from 'react';
import { playTap } from '@/games/shared/sound';

/** A soft click for every button, link and choice that makes no sound of its own. */
export function TapSounds() {
  useEffect(() => {
    // on window, so that it runs after the button's own handler
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('button, a[href], label, summary')) playTap();
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);
  return null;
}
