import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig, finish, hide, newGame, nextRound, put, show, takePhone, type Game, type GameConfig } from './logic/engine';
import { TEXTS } from './texts';
import './remember-the-pictures.css';

export default function RememberThePictures() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // somebody else starts each time the same people play again
  const [first, setFirst] = useState(0);

  const start = (cfg: GameConfig, starter: number) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg, starter));
    setStatus('playing');
  };
  const go = (next: Game, sound: Parameters<typeof playSound>[0]) => {
    playSound(sound);
    setGame(next);
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {game.phase === 'over' && <Confetti />}
          <GameBoard
            game={game}
            names={config.names.map(playerName)}
            seconds={config.seconds}
            onShow={() => go(show(game), 'card')}
            onHide={() => {
              vibrate(40);
              go(hide(game), 'card');
            }}
            onPhone={() => setGame(takePhone(game))}
            onPut={(place, picture) => go(put(game, place, picture), 'paper')}
            onDone={() => go(finish(game), 'good')}
            onNext={() => {
              const next = nextRound(game);
              go(next, next.phase === 'over' ? 'win' : 'card');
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
