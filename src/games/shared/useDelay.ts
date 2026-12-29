import { useCallback, useEffect, useRef } from 'react';

/** One pending timeout. Starting a new one, calling cancel or leaving the game stops the old one. */
export function useDelay() {
  const id = useRef(0);
  const cancel = useCallback(() => window.clearTimeout(id.current), []);
  const run = useCallback(
    (action: () => void, ms: number) => {
      cancel();
      id.current = window.setTimeout(action, ms);
    },
    [cancel]
  );
  useEffect(() => cancel, [cancel]);
  return { run, cancel };
}
