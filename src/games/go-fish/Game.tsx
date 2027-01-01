import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { goFish } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function GoFish() {
  return <GameFlow info={goFish} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
