import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { around, lost, newGame, nextNumber, numbersIn, placeOf, write, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../black-hole.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rows, first), byWinners);
  const { rows, circles, turn, hole, winners } = game;
  const over = hole !== null;
  const sums = over ? lost(game, hole) : null;
  const near = over ? around(hole, rows) : [];
  const written = (p: number) => circles.filter((c) => c?.player === p).length;

  const tap = (i: number) => {
    const next = write(game, i);
    if (next === game) return;
    playSound(next.hole === null ? 'tap' : 'win');
    vibrate(20);
    setGame(next);
  };
  const label = (p: number) => (sums ? num(sums[p]) : written(p) < numbersIn(rows) ? num(written(p) + 1) : '–');

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => (sums ? `−${label(p)}` : `✎ ${label(p)}`)}
      valueLabel={(p) => fill(sums ? s.lost : s.next, { n: label(p) })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={
        sums
          ? fill(s.sums, { a: sums[0], b: sums[1], nameA: names[0], nameB: names[1] })
          : fill(s.place, { n: nextNumber(game) })
      }
      over={over}
      action={<span />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <div
            className="fit-grid hole-board"
            style={
              {
                '--columns': rows,
                '--rows': rows * 0.9 + 0.1,
                '--largest': '5.5rem',
                gridTemplateRows: `calc(var(--cell) * ${rows * 0.9 + 0.1})`,
              } as React.CSSProperties
            }
          >
            {circles.map((circle, i) => {
              const { row, column } = placeOf(i);
              const style = {
                '--x': (rows - 1 - row) / 2 + column,
                '--y': row,
                '--player': circle ? PLAYER_COLORS[circle.player] : undefined,
              } as React.CSSProperties;
              if (i === hole)
                return (
                  <span key={i} role="img" aria-label={s.hole} className="hole-circle hole-black" style={style}>
                    <span />
                  </span>
                );
              if (!circle)
                return (
                  <button
                    key={i}
                    onClick={() => tap(i)}
                    aria-label={fill(s.free, { n: i + 1 })}
                    className="hole-circle hole-free"
                    style={style}
                  >
                    <span />
                  </button>
                );
              return (
                <span
                  key={i}
                  role="img"
                  aria-label={fill(s.takenBy, { n: i + 1, value: circle.number, name: names[circle.player] })}
                  className={`hole-circle hole-taken ${circle.player === 1 ? 'hole-second' : ''} ${over && !near.includes(i) ? 'hole-safe' : ''}`}
                  style={style}
                >
                  <span className="fit-number">{num(circle.number)}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
