import { Play } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { COMMON } from './texts';

interface GameHomeProps {
  slug: string;
  title: React.ReactNode;
  children: React.ReactNode;
  /** Short facts such as "2–6 players". */
  facts: string[];
  onNewGame: () => void;
  /** A second button beside "New Game". */
  extra?: React.ReactNode;
}

/** The first screen of a game: its picture, what it is, and the button to start. */
export function GameHome({ slug, title, children, facts, onNewGame, extra }: GameHomeProps) {
  const { lang } = useText();
  return (
    <div className="flex h-(--screen) flex-col bg-paper text-ink md:grid md:h-auto md:min-h-(--screen) md:grid-cols-2 sideways:grid sideways:h-(--screen) sideways:min-h-0 sideways:grid-cols-[2fr_3fr]">
      <img
        src={`${BASE_PATH}/games/${slug}.webp`}
        alt=""
        className="min-h-0 w-full flex-1 object-cover md:h-full md:min-h-(--screen) sideways:h-(--screen) sideways:min-h-0"
      />
      <div className="flex shrink-0 flex-col justify-center px-6 pt-5 pb-6 sideways:py-2 md:py-7 md:px-[clamp(2rem,5vw,5rem)]">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl sideways:text-3xl">{title}</h1>
        {children}
        <div className="mt-5 flex flex-wrap gap-3 max-sm:*:flex-1 max-sm:*:justify-center max-sm:*:px-4 max-sm:*:whitespace-nowrap sideways:mt-3 sideways:*:py-2.5">
          <button
            onClick={onNewGame}
            className="flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-lg font-extrabold text-paper transition-transform active:scale-95"
          >
            <Play className="h-5 w-5" />
            {COMMON[lang].newGame}
          </button>
          {extra}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm sideways:hidden font-bold text-dim">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
