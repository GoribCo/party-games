import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { guessMyNumber } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function GuessMyNumber() {
  return (
    <GameFlow
      info={guessMyNumber}
      texts={TEXTS}
      setup={GameSetup}
      play={GameBoard}
      defaultConfig={defaultConfig}
      seats={2}
    />
  );
}
