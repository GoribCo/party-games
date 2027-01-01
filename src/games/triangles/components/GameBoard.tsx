import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { join, newGame, partners, pointsOf, rolled, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../triangles.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  const [from, setFrom] = useState<number | null>(null);
  const { dots, lines, triangles, turn, left, winners, closed } = game;
  const over = winners.length > 0;
  const drawing = !over && left > 0;
  const targets = from === null ? [] : partners(game, from);

  const tap = (i: number) => {
    if (from === i) return setFrom(null);
    if (from === null || !targets.includes(i)) {
      playSound('tap');
      return setFrom(i);
    }
    const next = join(game, from, i);
    playSound(next.winners.length > 0 ? 'win' : next.closed > 0 ? 'good' : 'tap');
    vibrate(next.closed > 0 ? 40 : 15);
    setFrom(null);
    setGame(next);
  };

  const toDo =
    left === 0 ? s.rollFirst : from !== null ? s.second : config.rule === 'die' ? count(s.lines, left) : s.tapTwo;
  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(pointsOf(game, p))}
      valueLabel={(p) => count(s.has, pointsOf(game, p))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={over ? s.full : closed > 0 && from === null ? `${count(s.closed, closed)} ${toDo}` : toDo}
      over={over}
      action={
        config.rule === 'die' ? (
          <RollButton disabled={left > 0} onRolled={([value]) => setGame(rolled(game, value))} />
        ) : (
          <span />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <div
            className="fit-grid"
            style={{ '--columns': 1, '--rows': 1, '--largest': '40rem' } as React.CSSProperties}
          >
            <div className="tri-board" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                {triangles.map(({ corners, player }) => {
                  const points = corners.map((i) => dots[i]);
                  const [x, y] = [
                    points.reduce((sum, p) => sum + p.x, 0) / 3,
                    points.reduce((sum, p) => sum + p.y, 0) / 3,
                  ];
                  return (
                    <g key={corners.join()} className="tri-new">
                      <polygon
                        points={points.map((p) => `${p.x},${p.y}`).join(' ')}
                        fill={PLAYER_COLORS[player]}
                        opacity="0.5"
                      />
                      <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize="5" fontWeight="800" fill="#17203a">
                        {num(player + 1)}
                      </text>
                    </g>
                  );
                })}
                {lines.map(({ ends: [a, b], player }) => (
                  <line
                    key={`${a}-${b}`}
                    x1={dots[a].x}
                    y1={dots[a].y}
                    x2={dots[b].x}
                    y2={dots[b].y}
                    stroke={PLAYER_COLORS[player]}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                ))}
              </svg>
              {dots.map((dot, i) => (
                <button
                  key={i}
                  disabled={!drawing || partners(game, i).length === 0}
                  onClick={() => tap(i)}
                  aria-pressed={from === i}
                  aria-label={fill(s.dot, { n: i + 1 })}
                  className={`tri-dot ${from === i ? 'tri-from' : targets.includes(i) ? 'tri-to' : ''}`}
                  style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
