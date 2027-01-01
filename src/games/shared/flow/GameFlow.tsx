import { useState } from 'react';
import type { GameInfo } from '@/games/types';
import type { Lang } from '@/i18n/strings';
import { useGameTexts } from '../texts';
import { GameHome, type HomeTexts } from './GameHome';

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

/** The way through a game: its first screen, the setup, the game, and again. */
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

  if (status === 'home')
    return (
      <GameHome
        info={info}
        intro={s.intro}
        facts={[...s.facts, s.onePhone, s.offline]}
        onNewGame={() => setStatus('setup')}
      />
    );
  if (status === 'setup')
    return (
      <Setup
        initial={config}
        onCancel={() => setStatus('home')}
        onStart={(next) => {
          setConfig(next);
          setRound(0);
          setStatus('playing');
        }}
      />
    );
  return (
    <Play
      key={round}
      config={config}
      names={config.names.map(playerName)}
      first={round % Math.max(seats, config.names.length)}
      onAgain={() => setRound(round + 1)}
      onHome={() => setStatus('home')}
      onQuit={() => setStatus('setup')}
    />
  );
}
