import { useCallback, useEffect, useRef } from 'react';
import { later } from '../clock';

/** One pending timeout. Starting a new one, calling cancel or leaving the game stops the old one. */
export function useDelay() {
  const stop = useRef(() => {});
  const cancel = useCallback(() => stop.current(), []);
  const run = useCallback(
    (action: () => void, ms: number) => {
      cancel();
      stop.current = later(action, ms);
    },
    [cancel]
  );
  useEffect(() => cancel, [cancel]);
  return { run, cancel };
}
