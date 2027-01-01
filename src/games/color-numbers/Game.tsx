import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { colorNumbers } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function ColorNumbers() {
  return (
    <GameFlow info={colorNumbers} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
