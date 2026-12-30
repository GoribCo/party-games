import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { chooseSecret, defaultConfig, guess, newGame, other, type Game, type GameConfig, type Player } from './logic/engine';
import { TEXTS } from './texts';
import './guess-my-number.css';

export default function GuessMyNumber() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // the other player starts when the same two play again
  const [first, setFirst] = useState<Player>(0);

  const start = (cfg: GameConfig, starter: Player) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg, starter));
    setStatus('playing');
  };
  const tryNumber = (g: Game, number: string) => {
    const next = guess(g, number);
    const last = next.guesses[g.turn].at(-1);
    playSound(next.winners.length > 0 ? 'win' : last && last.places + last.others > 0 ? 'good' : 'bad');
    vibrate(20);
    setGame(next);
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {game.winners.length > 0 && <Confetti />}
          <GameBoard
            game={game}
            names={config.names.map(playerName)}
            onSecret={(player, number) => {
              playSound('paper');
              setGame(chooseSecret(game, player, number));
            }}
            onGuess={(number) => tryNumber(game, number)}
            onAgain={() => start(config, other(first))}
            onHome={() => setStatus('home')}
            onQuit={() => setStatus('setup')}
          />
        </>
      )}
    </>
  );
}
