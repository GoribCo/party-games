import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { threeSecretCards } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function ThreeSecretCards() {
  return (
    <GameFlow info={threeSecretCards} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
