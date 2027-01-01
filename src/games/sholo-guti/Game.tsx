import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { sholoGuti } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SholoGuti() {
  return (
    <GameFlow
      info={sholoGuti}
      texts={TEXTS}
      setup={GameSetup}
      play={GameBoard}
      defaultConfig={defaultConfig}
      seats={2}
    />
  );
}
