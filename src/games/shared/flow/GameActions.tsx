import { createContext, useContext, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LogOut } from 'lucide-react';
import { useText } from '@/i18n/settings';

/** Provided by the page around the game. */
export const GameBarContext = createContext<{
  bar: HTMLElement | null;
  setUnsaved: (unsaved: boolean) => void;
  /** Called when a game has started. */
  onPlay: () => void;
}>({
  bar: null,
  setUnsaved: () => {},
  onPlay: () => {},
});

interface GameActionsProps {
  /** True while leaving the page would lose a game, so the bar asks first. */
  unsaved?: boolean;
  children: React.ReactNode;
}

/** Puts a running game's own buttons in the bar at the top of the page. */
export function GameActions({ unsaved = false, children }: GameActionsProps) {
  const { bar, setUnsaved, onPlay } = useContext(GameBarContext);
  useEffect(onPlay, [onPlay]);
  useEffect(() => {
    setUnsaved(unsaved);
    return () => setUnsaved(false);
  }, [setUnsaved, unsaved]);
  return bar && createPortal(children, bar);
}

export function QuitButton({ onClick }: { onClick: () => void }) {
  const { t } = useText();
  return (
    <button
      onClick={onClick}
      className="flex h-10 items-center gap-2 rounded-lg px-2.5 text-[0.9375rem] max-[22rem]:px-1.5 max-[22rem]:text-sm font-medium hover:bg-ink/10"
    >
      <LogOut className="h-4 w-4 max-sm:hidden" aria-hidden="true" /> {t('quit')}
    </button>
  );
}

/** For games with keyboard controls: keys pressed on the bar or in the rules belong to those, not to the game. */
export const isBarKey = (e: KeyboardEvent) =>
  e.target instanceof Element && e.target.closest('[data-game-bar]') !== null;
