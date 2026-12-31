import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { useDelay } from '../shared/useDelay';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { claim, defaultConfig, draw, isOver, newGame, openSquares, other, winnerOf, type Game, type GameConfig, type Player } from './logic/engine';
import { TEXTS } from './texts';
import './number-tic-tac-toe.css';

/** How long a single card is seen before it goes to its square. */
const SHOW_MS = 700;

export default function NumberTicTacToe() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // the other player starts when the same two play again
  const [first, setFirst] = useState<Player>(0);
  const delay = useDelay();

  const start = (cfg: GameConfig, starter: Player) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg, starter));
    setStatus('playing');
  };
  const take = (g: Game, square: number) => {
    const next = claim(g, square);
    playSound(!isOver(next) ? (next.lines.length > g.lines.length ? 'good' : 'tap') : winnerOf(next) === null ? 'bad' : 'win');
    vibrate(25);
    setGame(next);
  };
  const drawCards = (g: Game) => {
    const next = draw(g);
    if (next === g) return;
    playSound('paper');
    setGame(next);
    // one square needs no choice
    const open = openSquares(next);
    if (open.length === 1) delay.run(() => take(next, open[0]), SHOW_MS);
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {winnerOf(game) !== null && <Confetti />}
          <GameBoard
            game={game}
            names={config.names.map(playerName)}
            onDraw={() => drawCards(game)}
            onTake={(square) => take(game, square)}
            onAgain={() => start(config, other(first))}
            onHome={() => setStatus('home')}
            onQuit={() => {
              delay.cancel();
              setStatus('setup');
            }}
          />
        </>
      )}
    </>
  );
}
