import { GameHome } from '../../shared/GameHome';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  return (
    <GameHome slug="cap-flick" title="Cap Flick" facts={['2–6 players', '6–12 circles', 'One phone', 'Works offline']} onNewGame={onNewGame}>
      <p className="mt-3 max-w-md text-lg font-semibold text-ink/80">
        Take turns flicking your cap at the big circle. Stop inside it to fill one of your circles. First to fill them all wins!
      </p>
    </GameHome>
  );
}
