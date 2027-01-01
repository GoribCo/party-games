import { createContext, useContext, useEffect, useEffectEvent, useRef, useState } from 'react';

/** Provided by GameFlow. */
export const KeeperContext = createContext<{
  /** The state to go on with; undefined for a new game. */
  resumed?: unknown;
  keep: (state: unknown) => void;
  /** The game is over; the players who have won, nobody for a draw. */
  end: (winners: readonly number[]) => void;
}>({ keep: () => {}, end: () => {} });

/**
 * `useState` for the state of a whole game. It is kept after every move, so that the game can go on another day, and the
 * winners count for the evening. The state has to survive JSON.
 * @param ended The winners once the game is over, and null before that.
 * @param steady False for a state that cannot be picked up again, such as rolling dice. The one before it is kept.
 */
export function useKept<State>(
  make: () => State,
  ended: (state: State) => readonly number[] | null,
  steady: (state: State, kept: State) => boolean = () => true
) {
  const { resumed, keep, end } = useContext(KeeperContext);
  const [state, setState] = useState<State>(() => (resumed === undefined ? make() : (resumed as State)));
  // a game nobody has moved in is not worth keeping
  const kept = useRef(state);
  const over = useRef(false);

  const onChange = useEffectEvent((next: State) => {
    const winners = ended(next);
    if (winners) {
      if (!over.current) end(winners);
      over.current = true;
    } else if (next !== kept.current && steady(next, kept.current)) {
      kept.current = next;
      keep(next);
    }
  });
  useEffect(() => onChange(state), [state]);
  return [state, setState] as const;
}

/** For `ended`, when the state has a list of winners that is empty until the end. */
export const byWinners = ({ winners }: { winners: readonly number[] }) => (winners.length > 0 ? winners : null);
/** For `ended`, when the state has one winner, or null until the end. */
export const byWinner = ({ winner }: { winner: number | null }) => (winner === null ? null : [winner]);
/** One winner, or nobody for a draw. */
export const oneOrNobody = (winner: number | null) => (winner === null ? [] : [winner]);
/** Everybody with the most points. */
export const highest = (scores: readonly number[]) =>
  scores.flatMap((n, player) => (n === Math.max(...scores) ? [player] : []));
