import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { slidingNumbers } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SlidingNumbers() {
  return (
    <GameFlow info={slidingNumbers} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
