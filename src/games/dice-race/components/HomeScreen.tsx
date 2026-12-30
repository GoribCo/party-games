import { GameHome } from '../../shared/GameHome';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  return (
    <GameHome slug="dice-race" title="Dice Race" facts={['2–6 players', '3–15 scoops', 'One phone', 'Works offline']} onNewGame={onNewGame}>
      <p className="mt-2 max-w-md font-semibold sm:text-lg text-ink/80">
        Roll the dice, add it up, and stack your ice cream scoops. When every cone is full, the biggest total wins!
      </p>
    </GameHome>
  );
}
