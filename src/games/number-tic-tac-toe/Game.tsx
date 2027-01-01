import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { numberTicTacToe } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function NumberTicTacToe() {
  return (
    <GameFlow info={numberTicTacToe} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
