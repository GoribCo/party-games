import { GameActions, QuitButton } from './GameActions';
import { useGameTexts } from './texts';

const NONE = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };

/** Around the screens of a running game: the page colour, and Quit in the bar, which asks first while a game is running. */
export function GameFrame({ over, onQuit, children }: { over: boolean; onQuit: () => void; children: React.ReactNode }) {
  const { s } = useGameTexts(NONE);
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
  };
  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {children}
    </div>
  );
}
