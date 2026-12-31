import { GameFlow } from '../shared/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig } from './logic/engine';

export default function RoundJump() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} seats={2} />;
}
