import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { GameHome } from '../../shared/GameHome';

interface HomeScreenProps {
  muted: boolean;
  onToggleMute: () => void;
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */
  onContinue?: () => void;
}

const STEPS = ['Draw a card', 'Draw that many lines', 'Close a box, win its cookie'];

export function HomeScreen({ muted, onToggleMute, onNewGame, onContinue }: HomeScreenProps) {
  return (
    <div className="relative">
      <MuteButton muted={muted} onToggle={onToggleMute} className="absolute right-4 top-4 z-20 bg-paper!" />
      <GameHome
        slug="biskut-box"
        title="Biskut Box"
        facts={['2–4 players', 'Or play the computer', '3 board sizes', 'Works offline']}
        onNewGame={onNewGame}
        extra={
          onContinue && (
            <button
              onClick={onContinue}
              className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg font-extrabold transition-transform active:scale-95"
            >
              <RotateCcw className="h-5 w-5" />
              Continue
            </button>
          )
        }
      >
        <ol className="mt-2 flex list-decimal flex-col pl-6 sm:text-lg sm:gap-1 font-semibold text-ink/80 marker:font-bold marker:text-accent">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="font-semibold sm:mt-2 sm:text-lg sideways:hidden text-ink/80">Most cookies wins!</p>
      </GameHome>
    </div>
  );
}

export function MuteButton({
  muted,
  onToggle,
  className = '',
}: {
  muted: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label="Sound"
      aria-pressed={!muted}
      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-ink/10 text-ink transition hover:bg-ink/20 active:scale-95 ${className}`}
    >
      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
    </button>
  );
}
