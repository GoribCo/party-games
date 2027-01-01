import { useMemo, useState } from 'react';
import type { GameConfig, GameState, Player } from '../logic/types';
import { applyRoll, computeRankings, createPlayers, currentTotal, melts, rollDice } from '../logic/engine';
import { GameBoard } from './GameBoard';
import { GameResults } from './GameResults';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { useGameTexts } from '@/games/shared/texts';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useKept } from '@/games/shared/flow/useKept';
import { TEXTS } from '../texts';

const ROLL_MS = 1000;

const newGame = (config: GameConfig): GameState => ({
  status: 'playing',
  players: createPlayers(config),
  activePlayerIndex: 0,
  turnNumber: 1,
  rankings: [],
  lastRoll: null,
  message: { kind: 'start', player: 0 },
  rolling: false,
  stackSize: config.stackSize,
  rule: config.rule,
});

/** The game and its end; the setup comes before it. */
export function GamePlay({ config, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [state, setState] = useKept(
    () => newGame(config),
    (g) => (g.status === 'results' ? g.rankings.filter((r) => r.rank === 1).map((r) => r.player.colorIndex) : null),
    (g) => !g.rolling
  );
  const rollEnd = useDelay();
  const [freshId, setFreshId] = useState<string | null>(null);

  const handleRoll = () => {
    if (state.rolling || state.status !== 'playing') return;
    const idx = state.activePlayerIndex;
    const roller = state.players[idx];
    const { rule } = state;
    const dice = rule === 'two' ? [rollDice(), rollDice()] : [rollDice()];
    playSound('roll');

    setState((s) => ({ ...s, rolling: true, lastRoll: dice, message: null }));
    setFreshId(null);

    rollEnd.run(() => {
      setFreshId(roller.id);
      const melted = melts(rule, dice);
      playSound(melted ? 'bad' : 'good');
      vibrate(melted ? [30, 60, 30] : 25);
      setState((s) => {
        const players = s.players.map((p, i) => (i === idx ? applyRoll(p, dice, s.stackSize, rule) : p));
        const before = currentTotal(s.players[idx]);

        if (players.every((p) => p.finished)) {
          playSound('win');
          return {
            ...s,
            players,
            rolling: false,
            message: null,
            rankings: computeRankings(players),
            status: 'results',
          };
        }

        const nextIdx = (idx + 1) % players.length;
        return {
          ...s,
          players,
          rolling: false,
          message: melted
            ? { kind: 'melted', player: idx, after: currentTotal(players[idx]), next: nextIdx }
            : { kind: 'rolled', player: idx, roll: dice.reduce((a: number, b) => a + b, 0), before, next: nextIdx },
          activePlayerIndex: nextIdx,
          turnNumber: nextIdx === 0 ? s.turnNumber + 1 : s.turnNumber,
        };
      });
    }, ROLL_MS);
  };

  const { playerName } = useGameTexts(TEXTS);
  // what the screens show: players without a name of their own get one in the site's language
  const named = useMemo(() => {
    const name = (p: Player) => ({ ...p, name: playerName(p.name, p.colorIndex) });
    return {
      ...state,
      players: state.players.map(name),
      rankings: state.rankings.map((r) => ({ ...r, player: name(r.player) })),
    };
  }, [state, playerName]);

  if (state.status === 'results')
    return (
      <>
        <Confetti />
        <GameResults
          rankings={named.rankings}
          players={named.players}
          stackSize={state.stackSize}
          onPlayAgain={onAgain}
          onNewGame={onHome}
        />
      </>
    );
  return <GameBoard state={named} freshId={freshId} onRoll={handleRoll} onQuit={onQuit} />;
}
