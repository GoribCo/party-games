import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { matchTheDots } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function MatchTheDots() {
  return (
    <GameFlow info={matchTheDots} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
