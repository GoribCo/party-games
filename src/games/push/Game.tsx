import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { push } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function Push() {
  return <GameFlow info={push} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
