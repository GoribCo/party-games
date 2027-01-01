import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { swapSides } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SwapSides() {
  return (
    <GameFlow
      info={swapSides}
      texts={TEXTS}
      setup={GameSetup}
      play={GameBoard}
      defaultConfig={defaultConfig}
      seats={2}
    />
  );
}
