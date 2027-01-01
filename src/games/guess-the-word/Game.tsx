import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { guessTheWord } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';
import './guess-the-word.css';

export default function GuessTheWord() {
  return <GameFlow info={guessTheWord} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
