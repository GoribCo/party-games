import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { sendAcross } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';
import './send-across.css';

export default function SendAcross() {
  return <GameFlow info={sendAcross} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
