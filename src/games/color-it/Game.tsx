import { GameFlow } from '../shared/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig } from './logic/config';

export default function ColorIt() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
