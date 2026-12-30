import { useMemo, useState } from 'react';
import type { GameConfig, GameState, Player } from './logic/types';
import {
  applyRoll,
  computeRankings,
  createPlayers,
  currentTotal,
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
    stackSize: defaultConfig().stackSize,
  };
}

export default function DiceRace() {
  const [state, setState] = useState<GameState>(freshInitialState);
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const rollEnd = useDelay();
  const [freshId, setFreshId] = useState<string | null>(null);

  const startSetup = () => setState((s) => ({ ...s, status: 'setup' }));
  const cancelSetup = () => setState((s) => ({ ...s, status: 'home' }));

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
      message: { kind: 'start', player: 0 },
      rolling: false,
      stackSize: cfg.stackSize,
    });
    setFreshId(null);
  };

  const handleRoll = () => {
    if (state.rolling || state.status !== 'playing') return;
    const idx = state.activePlayerIndex;
    const roller = state.players[idx];
    const roll = rollDice();

    setState((s) => ({ ...s, rolling: true, lastRoll: roll, message: null }));
    setFreshId(null);

    rollEnd.run(() => {
      setFreshId(roller.id);
      setState((s) => {
        const players = s.players.map((p, i) => (i === idx ? applyRoll(p, roll, s.stackSize) : p));
        const before = currentTotal(s.players[idx]);

        if (players.every((p) => p.finished)) {
          return { ...s, players, rolling: false, message: null, rankings: computeRankings(players), status: 'results' };
        }

        const nextIdx = (idx + 1) % players.length;
        return {
          ...s,
          players,
          rolling: false,
          message: { kind: 'rolled', player: idx, roll, before, next: nextIdx },
          activePlayerIndex: nextIdx,
          turnNumber: nextIdx === 0 ? s.turnNumber + 1 : s.turnNumber,
        };
      });
    }, ROLL_MS);
  };

  const newGame = () => setState(freshInitialState());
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
      {screen === 'setup' && <GameSetup initial={config} onCancel={cancelSetup} onStart={startGame} />}
      {screen === 'playing' && activePlayer && (
        <GameBoard state={named} freshId={freshId} onRoll={handleRoll} onQuit={quitToSetup} />
      )}
      {screen === 'results' && state.rankings.length > 0 && (
        <>
          <Confetti />
          <GameResults
            rankings={named.rankings}
            players={named.players}
            stackSize={state.stackSize}
            onPlayAgain={() => startGame(config)}
            onNewGame={newGame}
          />
        </>
      )}
    </>
  );
}
