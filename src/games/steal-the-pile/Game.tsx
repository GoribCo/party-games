import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { stealThePile } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function StealThePile() {
  return (
    <GameFlow info={stealThePile} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
