import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { stopOrRoll } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function StopOrRoll() {
  return <GameFlow info={stopOrRoll} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
