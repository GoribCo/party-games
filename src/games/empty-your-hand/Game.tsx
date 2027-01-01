import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { emptyYourHand } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function EmptyYourHand() {
  return (
    <GameFlow info={emptyYourHand} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
