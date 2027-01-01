import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Game, GameConfig, GameStatus, HighCard, Player } from './logic/types';
import { boardOf, COMPUTER_CARD_MS, COMPUTER_LINE_MS, GAME_OVER_MS, TOO_BIG_MS } from './logic/constants';
import {
  defaultConfig,
  drawCard,
  drawHighCard,
  drawLine,
  newGame,
  passTurn,
  rematchStarter,
  winners,
} from './logic/engine';
import { chooseLine } from './logic/ai';
import { loadConfig, loadGame, saveConfig, saveGame } from './logic/storage';
import { HomeScreen } from './components/HomeScreen';
import { GameSetup } from './components/GameSetup';
import { HighCardScreen } from './components/HighCardScreen';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import './biskut-box.css';
import { BarBack } from '@/games/shared/flow/BarBack';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { countGame } from '@/games/shared/evening';
import { useGameTexts } from '@/games/shared/texts';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { TEXTS } from './texts';

const ROLL_MS = 700;
const flipSound = () => playSound('card');

export default function BiskutBox() {
  const [status, setStatus] = useState<GameStatus>('home');
  const [config, setConfig] = useState<GameConfig>(() => loadConfig() ?? defaultConfig());
  const [highCard, setHighCard] = useState<HighCard | null>(null);
  const [game, setGame] = useState<Game | null>(null);
  const [saved, setSaved] = useState(loadGame);
  /** What the die will show, while it rolls. */
  const [rolling, setRolling] = useState<number | null>(null);
  const { run, cancel } = useDelay();

  const startGame = (cfg: GameConfig, starter: Player) => {
    setGame(newGame(cfg.seats.length, boardOf(cfg), starter, Math.random, cfg.cards, cfg.die));
    setStatus('playing');
  };
  const startSetup = (cfg: GameConfig) => {
    setConfig(cfg);
    saveConfig(cfg);
    if (!cfg.cards || cfg.die) return startGame(cfg, 0);
    setHighCard(drawHighCard(cfg.seats.length));
    setStatus('highcard');
  };
  const continueGame = () => {
    if (!saved) return;
    setConfig(saved.config);
    setGame(saved.game);
    setStatus('playing');
  };

  // Keep an unfinished game, so closing the browser or a phone call does not lose it.
  useEffect(() => {
    if (status === 'playing' && game) saveGame(game.phase === 'over' ? null : { config, game });
  }, [status, game, config]);

  const takeCard = useCallback(
    (g: Game) => {
      const next = drawCard(g);
      if (next === g) return;
      playSound(g.die ? 'roll' : 'card');
      vibrate(15);
      if (!g.die) return setGame(next);
      setRolling(next.card);
      run(() => {
        setRolling(null);
        setGame(next);
      }, ROLL_MS);
    },
    [run]
  );
  const putLine = useCallback(
    (g: Game, line: number) => {
      const next = drawLine(g, line);
      if (next === g) return;
      const won = next.boxes.some((owner, box) => owner !== g.boxes[box]);
      playSound('line', next.turnLines.length);
      if (won) playSound('cookie');
      vibrate(won ? 40 : 10);
      setGame(next);
      if (next.phase === 'over')
        countGame(
          config.seats.map(({ kind, name }) => (kind === 'human' ? name : null)),
          winners(next)
        );
    },
    [config]
  );

  // Computer players take their turn one step at a time, slowly enough to follow.
  useEffect(() => {
    if (status !== 'playing' || !game || (game.phase !== 'draw' && game.phase !== 'lines')) return;
    const { kind } = config.seats[game.turn];
    if (kind === 'human') return;
    const drawing = game.phase === 'draw';
    const t = window.setTimeout(
      () => (drawing ? takeCard(game) : putLine(game, chooseLine(game, kind))),
      drawing || game.turnLines.length === 0 ? COMPUTER_CARD_MS : COMPUTER_LINE_MS
    );
    return () => window.clearTimeout(t);
  }, [status, game, config, takeCard, putLine]);

  // A card that is too big stays on show for a moment, then the next player tries.
  useEffect(() => {
    if (status !== 'playing' || game?.phase !== 'toobig') return;
    const t = window.setTimeout(() => setGame(passTurn(game)), TOO_BIG_MS);
    return () => window.clearTimeout(t);
  }, [status, game]);

  // Leave the full board on screen for a moment before the results.
  const over = status === 'playing' && game?.phase === 'over';
  useEffect(() => {
    if (!over) return;
    const t = window.setTimeout(() => {
      playSound('win');
      setStatus('results');
    }, GAME_OVER_MS);
    return () => window.clearTimeout(t);
  }, [over]);

  const goHome = () => {
    setSaved(loadGame());
    setStatus('home');
  };
  const toSetup = () => {
    setStatus('setup');
  };
  const quit = () => {
    cancel();
    setRolling(null);
    goHome();
  };

  const { s, fill, playerName } = useGameTexts(TEXTS);
  // what the screens show: seats without a name of their own get one in the site's language
  const seats = useMemo(
    () =>
      config.seats.map((seat, i) => ({
        ...seat,
        name: seat.name || (seat.kind === 'human' ? playerName('', i) : fill(s.bot, { n: i + 1 })),
      })),
    [config, s, fill, playerName]
  );

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={toSetup} onContinue={saved ? continueGame : undefined} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={goHome} onStart={startSetup} />}
      {status === 'highcard' && highCard && (
        <HighCardScreen
          seats={seats}
          highCard={highCard}
          onFlip={flipSound}
          onCancel={toSetup}
          onStart={() => startGame(config, highCard.starter)}
        />
      )}
      {status === 'playing' && game && (
        <GameBoard
          game={game}
          seats={seats}
          rolling={rolling}
          onCard={() => takeCard(game)}
          onLine={(line) => putLine(game, line)}
          onQuit={quit}
        />
      )}
      {status === 'results' && game && (
        <>
          <Confetti />
          <BarBack onBack={goHome} />
          <GameResults
            game={game}
            seats={seats}
            onPlayAgain={() => startGame(config, rematchStarter(game))}
            onNewGame={goHome}
          />
        </>
      )}
    </>
  );
}
