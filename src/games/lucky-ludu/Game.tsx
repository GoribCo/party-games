import { useMemo, useState } from 'react';
import type { GameConfig, GameState, Player } from './logic/types';
import {
  applyRoll,
  computeRankings,
  createPlayers,
  defaultConfig,
  rollDice,
} from './logic/engine';
import { HomeScreen } from './components/HomeScreen';
import { GameSetup } from './components/GameSetup';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import { Confetti } from '../shared/Confetti';
import { useGameTexts } from '../shared/texts';
import { useDelay } from '../shared/useDelay';
import { TEXTS } from './texts';

const ROLL_MS = 1000;

function freshInitialState(): GameState {
  return {
    status: 'home',
    players: [],
    activePlayerIndex: 0,
    turnNumber: 1,
    rankings: [],
    lastRoll: null,
    message: null,
    rolling: false,
    foldCount: 3,
  };
}

function nextActiveIndex(players: Player[], from: number): number {
  for (let i = 1; i <= players.length; i += 1) {
    const idx = (from + i) % players.length;
    if (!players[idx].finished) return idx;
  }
  return from;
}

export default function LuckyLudu() {
  const [state, setState] = useState<GameState>(freshInitialState);
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const rollEnd = useDelay();
  const [freshSlot, setFreshSlot] = useState<[number, number] | null>(null);

  const startSetup = () =>
    setState((s) => ({ ...s, status: 'setup' }));

  const cancelSetup = () =>
    setState((s) => ({ ...s, status: 'home' }));

  const startGame = (cfg: GameConfig) => {
    setConfig(cfg);
    const players = createPlayers(cfg);
    setState({
      status: 'playing',
      players,
      activePlayerIndex: 0,
      turnNumber: 1,
      rankings: [],
      lastRoll: null,
      message: { kind: 'turn', player: 0 },
      rolling: false,
      foldCount: cfg.foldCount,
    });
    setFreshSlot(null);
  };

  const handleRoll = () => {
    const active = state.players[state.activePlayerIndex];
    if (state.rolling || !active || active.finished) return;

    const roll = rollDice();
    setState((s) => ({ ...s, rolling: true, lastRoll: roll, message: null }));

    // nothing else can change the game while the dice rolls, so the result is worked out from this state
    rollEnd.run(() => {
      const target = clonePlayer(active);
      const outcome = applyRoll(target, roll);
      if (outcome.finished) {
        target.finished = true;
        target.finishedAtTurn = state.turnNumber;
      }
      const players = state.players.map((p) => (p.id === target.id ? target : p));
      const rolled = { ...state, players, rolling: false, lastRoll: roll, message: null };
      setFreshSlot(outcome.slot);

      if (players.every((p) => p.finished)) {
        setState({ ...rolled, rankings: computeRankings(players), status: 'results' });
      } else if (outcome.rollAgain) {
        setState({ ...rolled, message: { kind: 'filled', roll } });
      } else {
        const from = state.activePlayerIndex;
        const next = nextActiveIndex(players, from);
        setState({
          ...rolled,
          message: outcome.finished ? { kind: 'complete', player: from, next } : { kind: 'taken', roll, next },
          activePlayerIndex: next,
          turnNumber: next <= from ? state.turnNumber + 1 : state.turnNumber,
        });
      }
    }, ROLL_MS);
  };

  const handlePass = () => {
    setState((s) => {
      if (s.rolling) return s;
      const active = s.players[s.activePlayerIndex];
      if (!active || active.finished) return s;
      const nextIdx = nextActiveIndex(s.players, s.activePlayerIndex);
      const advancedTurn = nextIdx <= s.activePlayerIndex ? s.turnNumber + 1 : s.turnNumber;
      return {
        ...s,
        lastRoll: null,
        message: { kind: 'turn', player: nextIdx },
        activePlayerIndex: nextIdx,
        turnNumber: advancedTurn,
      };
    });
    setFreshSlot(null);
  };

  const playAgain = () => {
    // same config, fresh boards
    startGame(config);
  };

  const newGame = () => {
    setState(freshInitialState());
  };

  const quitToSetup = () => {
    rollEnd.cancel();
    setState((s) => ({ ...s, status: 'setup' }));
  };

  const { playerName } = useGameTexts(TEXTS);
  // what the screens show: players without a name of their own get one in the site's language
  const named = useMemo(() => {
    const name = (p: Player) => ({ ...p, name: playerName(p.name, p.colorIndex) });
    return { ...state, players: state.players.map(name), rankings: state.rankings.map((r) => ({ ...r, player: name(r.player) })) };
  }, [state, playerName]);

  const screen = state.status;
  const activePlayer = state.players[state.activePlayerIndex];

  return (
    <>
      {screen === 'home' && <HomeScreen onNewGame={startSetup} />}
      {screen === 'setup' && (
        <GameSetup initial={config} onCancel={cancelSetup} onStart={startGame} />
      )}
      {screen === 'playing' && activePlayer && (
        <GameBoard
          state={named}
          freshSlot={freshSlot}
          onRoll={handleRoll}
          onPass={handlePass}
          onQuit={quitToSetup}
        />
      )}
      {screen === 'results' && state.rankings.length > 0 && (
        <>
          <Confetti />
          <GameResults rankings={named.rankings} onPlayAgain={playAgain} onNewGame={newGame} />
        </>
      )}
    </>
  );
}

function clonePlayer(p: Player): Player {
  return {
    ...p,
    folds: p.folds.map((f) => ({
      id: f.id,
      slots: f.slots.map((s) => ({ ...s })),
    })),
  };
}
