import { GameFlow } from '../shared/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig } from './logic/engine';
import './send-across.css';

export default function SendAcross() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
