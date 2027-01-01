import { useCallback, useEffect, useSyncExternalStore } from 'react';

const subscribe = (update: () => void) => {
  document.addEventListener('fullscreenchange', update);
  return () => document.removeEventListener('fullscreenchange', update);
};

// Browsers allow this only right after a tap. iPhones do not have it at all: there, the installed app is the full screen.
const enter = () => {
  if (!document.fullscreenElement)
    document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
};
const leave = () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
};

/** On phones and tablets a game opens in full screen, and leaving the game ends it. The player can switch at any time. */
export function useFullScreen() {
  const on = useSyncExternalStore(
    subscribe,
    () => document.fullscreenElement !== null,
    () => false
  );
  const possible = useSyncExternalStore(
    subscribe,
    () => document.fullscreenEnabled === true,
    () => false
  );

  useEffect(() => {
    if (!window.matchMedia('(pointer: coarse)').matches) return leave;
    // the tap that opened the game counts; after opening a link or reloading, the first tap in the game does
    if (navigator.userActivation?.isActive) enter();
    const onFirstTap = () => enter();
    document.addEventListener('click', onFirstTap, { once: true });
    return () => {
      document.removeEventListener('click', onFirstTap);
      leave();
    };
  }, []);

  const toggle = useCallback(() => (document.fullscreenElement ? leave() : enter()), []);
  return { on, possible, toggle };
}
