import { Play } from 'lucide-react';
import { BASE_PATH } from '@/site';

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
  return (
    <div className="flex min-h-(--screen) flex-col bg-paper text-ink md:grid md:grid-cols-2">
      <img
        src={`${BASE_PATH}/games/${slug}.webp`}
        alt=""
        className="h-[38dvh] w-full object-cover md:h-full md:min-h-(--screen)"
      />
      <div className="flex flex-1 flex-col justify-center px-6 py-7 md:px-[clamp(2rem,5vw,5rem)]">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        {children}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onNewGame}
            className="flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-lg font-extrabold text-paper transition-transform active:scale-95"
          >
            <Play className="h-5 w-5" />
            New Game
          </button>
          {extra}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-dim">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
