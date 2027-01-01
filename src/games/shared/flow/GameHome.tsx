import { Play, RotateCcw } from 'lucide-react';
import type { GameInfo } from '@/games/types';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { COMMON } from '../texts';
import { Button } from '../ui/Button';
import { ShareButton } from './ShareButton';

/** What a game's texts need for its first screen. */
export interface HomeTexts {
  intro: string;
  /** Short facts such as "2–6 players". */
  facts: string[];
}

interface GameHomeProps {
  info: GameInfo;
  /** In place of the intro. */
  children?: React.ReactNode;
  intro?: string;
  facts: string[];
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */
  onContinue?: () => void;
}

/** The first screen of a game: its picture, what it is, and the button to start. */
export function GameHome({ info, intro, children, facts, onNewGame, onContinue }: GameHomeProps) {
  const { lang, game } = useText();
  return (
    <div className="flex h-(--screen) flex-col bg-paper text-ink md:grid md:h-auto md:min-h-(--screen) md:grid-cols-2 sideways:grid sideways:h-(--screen) sideways:min-h-0 sideways:grid-cols-[2fr_3fr]">
      <div className="relative min-h-0 w-full flex-1 md:h-full md:min-h-(--screen) sideways:h-(--screen) sideways:min-h-0">
        <img
          src={`${BASE_PATH}/games/${info.slug}.webp`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <ShareButton
          info={info}
          className="absolute top-3 right-3 flex min-h-11 items-center gap-2 rounded-full bg-paper/90 px-4 font-bold transition-transform active:scale-95"
        />
      </div>
      <div className="flex shrink-0 animate-rise flex-col justify-center px-6 pt-5 pb-6 sideways:py-2 md:py-7 md:px-[clamp(2rem,5vw,5rem)]">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl sideways:text-3xl">
          {game(info).name}
        </h1>
        {children ?? <p className="mt-2 max-w-md font-semibold text-ink/80 sm:text-lg">{intro}</p>}
        <div className="mt-5 flex flex-wrap gap-3 max-sm:*:flex-1 max-sm:*:justify-center max-sm:*:px-4 max-sm:*:whitespace-nowrap sideways:mt-3 sideways:*:py-2.5">
          <button
            onClick={onNewGame}
            className="flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-lg font-extrabold text-paper transition-transform active:scale-95"
          >
            <Play className="h-5 w-5" />
            {COMMON[lang].newGame}
          </button>
          {onContinue && (
            <Button onClick={onContinue} tone="outline" size="large">
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              {COMMON[lang].continueGame}
            </Button>
          )}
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
