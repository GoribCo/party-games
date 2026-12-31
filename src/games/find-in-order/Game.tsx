import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig, flip, isOver, newGame, turnBack, type Game, type GameConfig } from './logic/engine';
import { TEXTS } from './texts';
import './find-in-order.css';

export default function FindInOrder() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // with secret turns, the board stays hidden until the next player has the phone
  const [here, setHere] = useState(false);
  // somebody else starts each time the same people play again
  const [first, setFirst] = useState(0);

  const start = (cfg: GameConfig, starter: number) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg, starter));
    setHere(false);
    setStatus('playing');
  };
  const turnOver = (g: Game, place: number) => {
    const next = flip(g, place);
    if (next === g) return;
    playSound(next.wrong !== null ? 'bad' : isOver(next) ? 'win' : 'good');
    if (next.wrong !== null) vibrate([30, 60, 30]);
    setGame(next);
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {isOver(game) && <Confetti />}
          <GameBoard
            game={game}
            here={here}
            onHere={() => setHere(true)}
            names={config.names.map(playerName)}
            onFlip={(place) => turnOver(game, place)}
            onTurnBack={() => {
              playSound('card');
              setGame(turnBack(game));
              setHere(false);
            }}
            onAgain={() => start(config, (first + 1) % config.names.length)}
            onHome={() => setStatus('home')}
            onQuit={() => setStatus('setup')}
          />
        </>
      )}
    </>
  );
}
