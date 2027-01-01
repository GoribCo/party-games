import { createContext, useContext, useEffect, useRef } from 'react';

/** What the bar at the top knows about the screen under it. */
export interface BarStep {
  /** One step back: from a game or its setup to the game's first screen. */
  back: () => void;
  /** A game is running, so the bar leaves it as much room as it can. */
  playing: boolean;
  /** Going back loses something, so the bar asks first. */
  unsaved: boolean;
}

/** Provided by the page around the game. */
export const GameBarContext = createContext<{
  /** Null on the first screen of a game, where Back leads to the list of games. */
  setStep: (step: BarStep | null) => void;
  /** Called when a game has started. */
  onPlay: () => void;
}>({ setStep: () => {}, onPlay: () => {} });

interface BarBackProps {
  onBack: () => void;
  playing?: boolean;
  unsaved?: boolean;
}

/** Tells the Back button in the bar where this screen came from. Draws nothing itself. */
export function BarBack({ onBack, playing = false, unsaved = false }: BarBackProps) {
  const { setStep, onPlay } = useContext(GameBarContext);
  const latest = useRef(onBack);
  useEffect(() => {
    latest.current = onBack;
  }, [onBack]);
  useEffect(() => {
    if (playing) onPlay();
  }, [playing, onPlay]);
  useEffect(() => {
    setStep({ back: () => latest.current(), playing, unsaved });
    return () => setStep(null);
  }, [setStep, playing, unsaved]);
  return null;
}

/** For games with keyboard controls: keys pressed on the bar or in its menu belong to those, not to the game. */
export const isBarKey = (e: KeyboardEvent) =>
  e.target instanceof Element && e.target.closest('[data-game-bar]') !== null;
