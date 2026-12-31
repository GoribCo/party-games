import { GameFlow } from '../shared/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig } from './logic/engine';
import './guess-the-word.css';

export default function GuessTheWord() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
