import { Home, RotateCcw } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { COMMON } from '../texts';

/** The two ways on from the end of a game. */
export function ResultButtons({ onAgain, onHome }: { onAgain: () => void; onHome: () => void }) {
  const { lang } = useText();
  const s = COMMON[lang];
  return (
    <div className="flex w-full gap-3 *:flex *:min-w-0 *:flex-1 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-3 *:py-4 *:font-extrabold *:transition-transform *:active:scale-95 sideways:*:py-2.5">
      <button onClick={onAgain} className="bg-ink text-paper">
        <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.playAgain}
      </button>
      <button onClick={onHome} className="border border-ink/25">
        <Home className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.newGame}
      </button>
    </div>
  );
}
