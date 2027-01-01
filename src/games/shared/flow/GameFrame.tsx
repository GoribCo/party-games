import { BarBack } from './BarBack';

/** Around the screens of a running game: the page color, and Back in the bar. It asks nothing, because the game is kept. */
export function GameFrame({ onQuit, children }: { onQuit: () => void; children: React.ReactNode }) {
  return (
    <div className="animate-fadeIn bg-paper text-ink">
      <BarBack playing onBack={onQuit} />
      {children}
    </div>
  );
}
