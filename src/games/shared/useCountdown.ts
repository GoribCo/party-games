import { useEffect, useState } from 'react';

/** Counts the seconds down from the first render on, and says once when the time is over. */
export function useCountdown(seconds: number, onTimeUp: () => void) {
  const [left, setLeft] = useState(seconds);
  const over = left <= 0;
  useEffect(() => {
    if (over) return onTimeUp();
    const id = window.setInterval(() => setLeft((n) => n - 1), 1000);
    return () => window.clearInterval(id);
    // onTimeUp is new on every render, and must not start the second again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);
  /** A mistake can cost some seconds. */
  const take = (n: number) => setLeft((l) => l - n);
  return { left: Math.max(0, left), take };
}
