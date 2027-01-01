import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { diceRows } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function DiceRows() {
  return <GameFlow info={diceRows} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
