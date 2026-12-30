import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { choosePoison, defaultConfig, isPoison, newGame, takeCandy, type Candy, type Game, type GameConfig } from './logic/engine';
import { TEXTS } from './texts';
import './poison-candy.css';

export default function PoisonCandy() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing' | 'results'>('home');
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
  const choose = (g: Game, candy: Candy) => {
    playSound('tap');
    setGame(choosePoison(g, candy));
  };
  const take = (g: Game, candy: Candy) => {
    const poison = isPoison(g, candy);
    playSound(poison ? 'bad' : 'paper');
    if (poison) vibrate([40, 60, 120]);
    setGame(takeCandy(g, candy));
  };

  const names = config.names.map(playerName);

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <GameBoard
          game={game}
          names={names}
          onChoose={(candy) => choose(game, candy)}
          onTake={(candy) => take(game, candy)}
          onResults={() => {
            playSound('win');
            setStatus('results');
          }}
          onQuit={() => setStatus('setup')}
        />
      )}
      {status === 'results' && game && (
        <>
          <Confetti />
          <GameResults game={game} names={names} onAgain={() => start(config, (first + 1) % config.names.length)} onHome={() => setStatus('home')} />
        </>
      )}
    </>
  );
}
