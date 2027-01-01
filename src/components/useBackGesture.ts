import { useEffect, useEffectEvent, useRef } from 'react';
import type { BarStep } from '@/games/shared/flow/BarBack';
import { changeLang, chosenLang } from '@/i18n/settings';
import { splitPath } from '@/i18n/paths';
import { BASE_PATH } from '@/site';

const here = () => splitPath(window.location.pathname.slice(BASE_PATH.length));
/** True while the browser is on the extra entry. */
const isDeep = () => window.history.state?.gameStep === true;
const goDeeper = () => window.history.pushState({ gameStep: true }, '');

/**
 * Makes the back gesture of the phone do the same as the arrow in the bar. A game and its setup are not pages of their own, so
 * while one of them is open the browser's history has one entry more, with the same address, for the gesture to take away.
 */
export function useBackGesture(
  path: string,
  step: BarStep | null,
  mayLeave: () => boolean,
  /** Closes the menu or the rules; false when neither is open. */
  closePanel: () => boolean
) {
  /** Our own history.back() is on its way. */
  const ours = useRef(false);
  const wasOpen = useRef(false);

  const onPop = useEffectEvent(() => {
    const now = here();
    if (now.path !== path) return; // another page
    // the entry under this one can still have the address of a language that was changed since
    const chosen = chosenLang();
    if (chosen && now.lang !== null && now.lang !== chosen) changeLang(chosen);
    if (ours.current) {
      ours.current = false;
      if (step && !isDeep()) goDeeper();
    } else if (step) {
      if (closePanel() || !mayLeave()) goDeeper();
      else step.back();
    } else {
      // the gesture forwards, which leads nowhere, or an entry left over from before a reload
      ours.current = isDeep();
      window.history.back();
    }
  });
  useEffect(() => {
    const pop = () => onPop();
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);

  useEffect(() => {
    if (step) {
      if (!isDeep()) goDeeper();
    } else if (wasOpen.current && isDeep()) {
      // closed by a button
      ours.current = true;
      window.history.back();
    }
    wasOpen.current = step !== null;
  }, [step]);
}
