import { useState } from 'react';
import { Dices, Hand } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { rollDice, type DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { newGame, rolled, stop, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../stop-or-roll.css';

const ROLL_MS = 650;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, config.goal, names.length, first), byWinners);
  const [dice, setDice] = useState<DiceFace[]>(() => Array(config.rule === 'two' ? 2 : 1).fill(6));
  const [rolling, setRolling] = useState(false);
  const { run } = useDelay();
  const { goal, totals, turn, pot, last, winners } = game;
  const over = winners.length > 0;
  // a lost pot stays in sight for a moment before the phone goes on
  const shown = useLag(turn, 900);
  const waiting = rolling || shown !== turn;

  const show = (next: Game) => {
    setGame(next);
    const lost = next.last && next.last.kind !== 'kept';
    playSound(next.winners.length > 0 ? 'win' : lost ? 'bad' : next.last ? 'good' : 'tap');
    vibrate(lost ? [60, 40, 60] : 20);
  };
  const roll = () => {
    const values = dice.map(rollDice);
    playSound('roll');
    setDice(values);
    setRolling(true);
    run(() => {
      setRolling(false);
      show(rolled(game, values));
    }, ROLL_MS);
  };

  const someoneThere = !over && totals.some((n) => n >= goal);
  const happened = last && fill(s[last.kind], { name: names[last.player], n: last.points });
  const news = over
    ? Math.max(...totals) >= goal
      ? s.reached
      : s.late
    : happened
      ? happened
      : someoneThere
        ? fill(s.there, { name: names[totals.findIndex((n) => n >= goal)] })
        : pot > 0
          ? s.goOn
          : s.rollFirst;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => num(totals[p])}
      valueLabel={(p) => fill(s.ofGoal, { n: totals[p], all: goal })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[shown] })}
      news={news}
      warn={!over && last !== null && last.kind !== 'kept'}
      over={over}
      action={
        <div className="grid w-full max-w-md grid-cols-2 gap-3 *:flex *:min-w-0 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-2 *:py-3.5 *:text-lg *:font-extrabold *:transition *:active:scale-95 *:disabled:opacity-40 sideways:*:py-2">
          <button
            onClick={() => show(stop(game))}
            disabled={waiting || pot === 0}
            aria-label={fill(s.stopWith, { n: pot })}
            className="border-2 border-ink"
          >
            <Hand className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.stop}
          </button>
          <button onClick={roll} disabled={waiting} className="bg-ink text-paper">
            <Dices className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.roll}
          </button>
        </div>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table pot-table" style={{ '--player': PLAYER_COLORS[shown] } as React.CSSProperties}>
        <div className="pot-row">
          <div className="flex gap-3" aria-label={dice.map((n) => num(n)).join(', ')} role="img">
            {dice.map((value, i) => (
              <DiceRollAnimation key={i} rolling={rolling} value={value} size={dice.length > 1 ? 64 : 80} />
            ))}
          </div>
          <p className="pot">
            <span>{s.pot}</span>
            <strong key={`${turn}-${pot}`}>{num(pot)}</strong>
          </p>
        </div>
        <ol className="pot-roads" aria-hidden="true">
          {totals.map((n, p) => (
            <li key={p} style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}>
              <span className="pot-road">
                <i style={{ width: `${Math.min(100, (n / goal) * 100)}%` }} />
                {p === turn && !over && (
                  <i
                    className="pot-open"
                    style={{
                      left: `${Math.min(100, (n / goal) * 100)}%`,
                      width: `${Math.min(100 - Math.min(100, (n / goal) * 100), (pot / goal) * 100)}%`,
                    }}
                  />
                )}
                <b>{num(p + 1)}</b>
              </span>
              <span className="pot-goal">{num(goal)}</span>
            </li>
          ))}
        </ol>
      </div>
    </BoardLayout>
  );
}
