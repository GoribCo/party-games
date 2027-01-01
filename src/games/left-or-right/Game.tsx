import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { leftOrRight } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function LeftOrRight() {
  return <GameFlow info={leftOrRight} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
