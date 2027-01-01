import { useEffect, useMemo, useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { finishOf, newGame, rolled, routes, stepsToFinish, walk, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../maze-race.css';

const STEP_MS = 190;
/** Where a piece stands in its square, so that four of them have room. */
const CORNERS = [
  [0.3, 0.3],
  [0.7, 0.3],
  [0.3, 0.7],
  [0.7, 0.7],
];

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.size, names.length, first), byWinners);
  /** The squares a piece still walks to by itself. */
  const [way, setWay] = useState<number[]>([]);
  const { maze, places, turn, steps, winners } = game;
  const { size } = maze;
  const finish = finishOf(maze);
  const over = winners.length > 0;
  const left = useMemo(() => stepsToFinish(maze), [maze]);
  const walking = way.length > 0;
  const targets = walking || over ? [] : [...routes(game)];
  const arrived = names.findIndex((_, p) => places[p] === finish);

  useEffect(() => {
    if (!walking) return;
    const id = window.setTimeout(() => {
      const next = walk(game, way[0]);
      playSound(next.winners.length > 0 ? 'win' : way[0] === finish ? 'good' : 'tap');
      setGame(next);
      setWay(way.slice(1));
    }, STEP_MS);
    return () => window.clearTimeout(id);
  }, [walking, way, game, finish, setGame]);

  const walls = useMemo(() => {
    const lines: string[] = [];
    for (let i = 0; i < size * size; i++) {
      const [x, y] = [i % size, Math.floor(i / size)];
      if (x < size - 1 && !maze.ways[i].includes(i + 1)) lines.push(`M${x + 1} ${y}v1`);
      if (y < size - 1 && !maze.ways[i].includes(i + size)) lines.push(`M${x} ${y + 1}h1`);
    }
    return lines.join('');
  }, [maze, size]);
  const at = (i: number) => ({ '--x': i % size, '--y': Math.floor(i / size) }) as React.CSSProperties;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => (places[p] === finish ? '⚑' : num(left[places[p]]))}
      valueLabel={(p) => (places[p] === finish ? s.reached : count(s.toGo, left[places[p]]))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={
        over
          ? s.reached
          : steps > 0
            ? count(s.walkN, steps)
            : arrived >= 0
              ? fill(s.atFlag, { name: names[arrived] })
              : s.rollFirst
      }
      over={over}
      action={
        <RollButton
          disabled={steps > 0 || walking}
          onRolled={([value]) => {
            vibrate(15);
            setGame(rolled(game, value));
          }}
        />
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <div
            className="fit-grid"
            style={{ '--columns': size, '--rows': size, '--largest': '5.5rem' } as React.CSSProperties}
          >
            <div
              className="maze-board"
              role="group"
              aria-label={s.maze}
              style={
                {
                  gridColumn: `span ${size}`,
                  gridRow: `span ${size}`,
                  '--player': PLAYER_COLORS[turn],
                } as React.CSSProperties
              }
            >
              <svg viewBox={`0 0 ${size} ${size}`} fill="none" aria-hidden="true">
                <rect x={size - 1} y={size - 1} width="1" height="1" fill="#f7d774" />
                <path
                  d={`M${size - 0.62} ${size - 0.18}v-.66l.42.2-.42.2`}
                  stroke="#17203a"
                  strokeWidth="0.06"
                  fill="#c4532f"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <path d={walls} stroke="#17203a" strokeWidth="0.09" strokeLinecap="round" />
                <rect width={size} height={size} stroke="#17203a" strokeWidth="0.12" strokeLinejoin="round" />
              </svg>
              {targets.map(([to, route]) => (
                <button
                  key={to}
                  className="maze-can"
                  style={at(to)}
                  aria-label={
                    to === finish
                      ? s.reached
                      : fill(s.goTo, { row: Math.floor(to / size) + 1, column: (to % size) + 1 })
                  }
                  onClick={() => {
                    vibrate(15);
                    setWay(route);
                  }}
                >
                  <i />
                </button>
              ))}
              {places.map((place, p) => (
                <span
                  key={p}
                  className="maze-piece"
                  style={
                    {
                      ...at(place),
                      '--dx': CORNERS[p][0],
                      '--dy': CORNERS[p][1],
                      '--player': PLAYER_COLORS[p],
                      zIndex: p === turn ? 2 : 1,
                    } as React.CSSProperties
                  }
                  aria-hidden="true"
                >
                  {num(p + 1)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
