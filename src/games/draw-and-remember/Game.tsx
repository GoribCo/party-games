import { GameFlow } from '../shared/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig } from './logic/engine';

export default function DrawAndRemember() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
