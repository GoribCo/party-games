import { useEffect, useState } from 'react';

/** The value as it was a moment ago, so that a move can be seen before the turn goes on. */
export function useLag<T>(value: T, ms: number): T {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (Object.is(shown, value)) return;
    const id = window.setTimeout(() => setShown(value), ms);
    return () => window.clearTimeout(id);
  }, [shown, value, ms]);
  return shown;
}
