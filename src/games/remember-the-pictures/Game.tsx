import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { rememberThePictures } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function RememberThePictures() {
  return (
    <GameFlow
      info={rememberThePictures}
      texts={TEXTS}
      setup={GameSetup}
      play={GameBoard}
      defaultConfig={defaultConfig}
    />
  );
}
