import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { roundJump } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function RoundJump() {
  return (
    <GameFlow
      info={roundJump}
      texts={TEXTS}
      setup={GameSetup}
      play={GameBoard}
      defaultConfig={defaultConfig}
      seats={2}
    />
  );
}
