import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { numberTower } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function NumberTower() {
  return <GameFlow info={numberTower} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
