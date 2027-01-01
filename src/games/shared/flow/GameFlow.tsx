import { useMemo, useState } from 'react';
import { rememberGame } from '@/games/shared/scores';
import type { GameInfo } from '@/games/types';
import type { Lang } from '@/i18n/strings';
import { useGameTexts } from '../texts';
import { GameHome, type HomeTexts } from './GameHome';
import { loadKept, saveKept, type Kept } from './kept';
import { KeeperContext } from './useKept';

export interface SetupProps<Config> {
  initial: Config;
  onCancel: () => void;
  onStart: (config: Config) => void;
}

export interface PlayProps<Config> {
  config: Config;
  /** Everybody's name; "Player 1" and so on for those who typed none. */
  names: string[];
  /** Who starts: somebody else each time the same people play again. */
  first: number;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

interface GameFlowProps<Config> {
  info: GameInfo;
  texts: Record<Lang, HomeTexts>;
  setup: React.ComponentType<SetupProps<Config>>;
  /** Starts a new game when it appears, so its state can live inside it. */
  play: React.ComponentType<PlayProps<Config>>;
  defaultConfig: () => Config;
  /** How many take turns, when that is more than there are names: the computer has none. */
  seats?: number;
}

/**
 * The way through a game: its first screen, the setup, the game, and again. An unfinished game is kept, and its first
 * screen offers to go on with it; `play` has to hold its state with `useKept` for that.
 */
export function GameFlow<Config extends { names: string[] }>({
  info,
  texts,
  setup: Setup,
  play: Play,
  defaultConfig,
  seats = 1,
}: GameFlowProps<Config>) {
  const { s, playerName } = useGameTexts(texts);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState(defaultConfig);
  const [round, setRound] = useState(0);
  const [kept, setKept] = useState(() => loadKept<Config>(info.slug));
  /** The state of a kept game, until a new one starts. */
  const [resumed, setResumed] = useState<unknown>();

  const keeper = useMemo(
    () => ({
      resumed,
      keep: (state: unknown) => saveKept(info.slug, { config, round, state }),
      end: (winners: readonly number[]) => {
        saveKept(info.slug, null);
        // with only one name in it, somebody played alone or against the computer
        rememberGame(info.slug, config.names, winners);
      },
    }),
    [resumed, info, config, round]
  );
  const goHome = () => {
    setKept(loadKept(info.slug));
    setStatus('home');
  };
  const play = (next: Kept<Config> | { config: Config; round: number; state?: undefined }) => {
    setConfig(next.config);
    setRound(next.round);
    setResumed(next.state);
    setStatus('playing');
  };

  if (status === 'home')
    return (
      <GameHome
        info={info}
        intro={s.intro}
        facts={[...s.facts, s.onePhone, s.offline]}
        onNewGame={() => setStatus('setup')}
        onContinue={kept ? () => play(kept) : undefined}
      />
    );
  if (status === 'setup')
    return <Setup initial={config} onCancel={goHome} onStart={(next) => play({ config: next, round: 0 })} />;
  return (
    <KeeperContext value={keeper}>
      <Play
        key={round}
        config={config}
        names={config.names.map(playerName)}
        first={round % Math.max(seats, config.names.length)}
        onAgain={() => play({ config, round: round + 1 })}
        onHome={goHome}
        onQuit={goHome}
      />
    </KeeperContext>
  );
}
