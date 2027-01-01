import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { RollButton } from '@/games/shared/dice/RollButton';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import {
  cross,
  crossed,
  newGame,
  NUMBERS,
  numbersFor,
  rolled,
  ROUNDS,
  type Choice,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../twelve.css';

export function GameBoard({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const { last, winners, dice } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 900);
  const active = over && names.length > 2 ? winners[0] : shown;
  const waiting = shown !== game.turn;

  const show = (next: Game) => {
    playSound(next.winners.length > 0 ? 'win' : next.dice ? 'tap' : next.last!.numbers.length > 0 ? 'good' : 'bad');
    vibrate(25);
    setGame(next);
  };
  const list = (numbers: number[]) => numbers.map((n) => num(n)).join(' + ');
  const news = over
    ? winners.some((p) => crossed(game.boards[p]) === NUMBERS)
      ? s.full
      : s.lastRound
    : dice
      ? s.choose
      : last
        ? last.numbers.length > 0
          ? fill(s.crossed, { name: names[last.player], n: last.numbers.map((n) => num(n)).join(', ') })
          : fill(s.nothing, { name: names[last.player] })
        : s.rollTwo;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => `${num(crossed(game.boards[p]))}/${num(NUMBERS)}`}
      valueLabel={(p) => fill(s.has, { n: crossed(game.boards[p]), all: NUMBERS })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={over || dice ? news : `${news} ${fill(s.roundOf, { n: Math.min(game.rounds + 1, ROUNDS), all: ROUNDS })}`}
      over={over}
      action={
        dice ? (
          <div className="flex w-full max-w-md items-center gap-2">
            {dice.map((n, i) => (
              <DiceRollAnimation key={i} rolling={false} value={n as DiceFace} size={44} />
            ))}
            {(['pair', 'sum'] as Choice[]).map((choice) => {
              const numbers = numbersFor(game.boards[game.turn], dice, choice);
              return (
                <button
                  key={choice}
                  disabled={numbers.length === 0}
                  onClick={() => show(cross(game, choice))}
                  className="twelve-choice"
                  aria-label={fill(s.crossOut, { n: numbers.map((n) => num(n)).join(', ') })}
                >
                  {numbers.length > 0
                    ? choice === 'pair'
                      ? numbers.map((n) => num(n)).join(' · ')
                      : `${list(dice)} = ${num(dice[0] + dice[1])}`
                    : '–'}
                </button>
              );
            })}
          </div>
        ) : (
          <RollButton dice={2} disabled={waiting} onRolled={([a, b]) => show(rolled(game, [a, b]))} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <div className="fit-room">
            <ol className="fit-grid" style={{ '--columns': 3, '--rows': 4 } as React.CSSProperties}>
              {game.boards[p].map((on, i) => (
                <li key={i} className={`twelve-cell ${on ? 'twelve-on' : ''}`}>
                  <span className="fit-number">{num(i + 1)}</span>
                  {on && <span className="sr-only">{s.isCrossed}</span>}
                </li>
              ))}
            </ol>
          </div>
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
