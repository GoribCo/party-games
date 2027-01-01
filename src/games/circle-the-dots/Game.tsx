import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { circleTheDots } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function CircleTheDots() {
  return (
    <GameFlow info={circleTheDots} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
