import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { makeSeven } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function MakeSeven() {
  return <GameFlow info={makeSeven} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
