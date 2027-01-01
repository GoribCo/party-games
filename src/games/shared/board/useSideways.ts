import { useSyncExternalStore } from 'react';

// the same as the "sideways:" styles
const QUERY = '(orientation: landscape) and (max-height: 500px)';

const subscribe = (update: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
};

/** True on a phone held sideways, for boards that are drawn differently there. */
export const useSideways = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
