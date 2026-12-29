import { GameHome } from '../../shared/GameHome';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  return (
    <GameHome slug="dice-race" title="Dice Race" facts={['2–6 players', '3–15 scoops', 'One phone', 'Works offline']} onNewGame={onNewGame}>
      <p className="mt-3 max-w-md text-lg font-semibold text-ink/80">
        Roll the dice, add it up, and stack your ice cream scoops. When every cone is full, the biggest total wins!
      </p>
    </GameHome>
  );
}
