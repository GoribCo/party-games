import { useMemo, useState } from 'react';
import type { GameConfig, GameState, Player } from './logic/types';
import {
  applyRoll,
  computeRankings,
  drawNumber,
  firstEnds,
  goesOn,
  rollsForCards,
  usesCards,
  createPlayers,
  defaultConfig,
  knockOff,
  knockTarget,
  rollDice,
} from './logic/engine';
import { HomeScreen } from './components/HomeScreen';
import { GameSetup } from './components/GameSetup';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { useDelay } from '../shared/useDelay';
import { TEXTS } from './texts';

const ROLL_MS = 1000;
const CARD_MS = 450;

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
    rule: 'classic',
    isCard: false,
    draws: 0,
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
      rule: cfg.rule,
      isCard: false,
      draws: 0,
    });
    setFreshSlot(null);
  };

  const handleRoll = () => {
    const active = state.players[state.activePlayerIndex];
    if (state.rolling || !active || active.finished) return;

    const { rule } = state;
    if (rollsForCards(rule) && state.draws === 0) {
      const n = rollDice();
      playSound('roll');
      setState((s) => ({ ...s, rolling: true, lastRoll: n, isCard: false, message: null }));
      setFreshSlot(null);
      rollEnd.run(() => setState((s) => ({ ...s, rolling: false, draws: n, message: { kind: 'draws', n } })), ROLL_MS);
      return;
    }

    const isCard = usesCards(rule);
    const roll = isCard ? drawNumber(Math.random, rule) : rollDice();
    playSound(isCard ? 'paper' : 'roll');
    setState((s) => ({ ...s, rolling: true, lastRoll: roll, isCard, message: null }));

    // nothing else can change the game while the dice rolls, so the result is worked out from this state
    rollEnd.run(() => {
      const target = clonePlayer(active);
      const outcome = applyRoll(target, roll, rule);
      if (outcome.finished) {
        target.finished = true;
        target.finishedAtTurn = state.turnNumber;
      }
      const players = state.players.map((p) => (p.id === target.id ? target : p));
      const from = state.activePlayerIndex;
      const victim = rule === 'knock' && !outcome.placed ? knockTarget(players, from, roll) : null;
      if (victim !== null) {
        players[victim] = clonePlayer(players[victim]);
        knockOff(players[victim], roll);
      }
      playSound(outcome.finished ? 'win' : outcome.placed ? 'good' : victim !== null ? 'bump' : 'bad');
      vibrate(outcome.placed ? 25 : [30, 60, 30]);
      const left = Math.max(0, state.draws - 1);
      const rolled = { ...state, players, rolling: false, lastRoll: roll, isCard, draws: outcome.finished ? 0 : left, message: null };
      setFreshSlot(outcome.slot);

      if (players.every((p) => p.finished) || (firstEnds(rule) && outcome.finished)) {
        setState({ ...rolled, rankings: computeRankings(players), status: 'results' });
      } else if (left > 0) {
        setState({ ...rolled, message: { kind: 'more', roll, placed: outcome.placed, left } });
      } else if (goesOn(rule) && outcome.placed) {
        setState({ ...rolled, message: { kind: rule === 'ten' ? 'tens' : 'under', roll } });
      } else if (outcome.rollAgain && !isCard) {
        setState({ ...rolled, message: outcome.placed ? { kind: 'filled', roll } : { kind: 'again' } });
      } else {
        const next = nextActiveIndex(players, from);
        setState({
          ...rolled,
          message: isCard ? { kind: 'cardEnd', roll, placed: outcome.placed, next } : outcome.finished ? { kind: 'complete', player: from, next } : victim !== null ? { kind: 'knocked', roll, victim, next } : { kind: 'taken', roll, next },
          activePlayerIndex: next,
          turnNumber: next <= from ? state.turnNumber + 1 : state.turnNumber,
        });
      }
    }, isCard ? CARD_MS : ROLL_MS);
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
          <GameResults rankings={named.rankings} cards={usesCards(state.rule)} onPlayAgain={playAgain} onNewGame={newGame} />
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
