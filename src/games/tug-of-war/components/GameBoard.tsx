import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import { newGame, pull, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../tug-of-war.css';

const INK = '#17203a';
const [SIDE, RADIUS] = [52, 34];
const LENGTH = SIDE * 2 + Math.PI * RADIUS;

/** A place on the road, a U with its ends at the top; `at` goes from -1 at the left end to 1 at the right one. */
function place(at: number): [number, number] {
  const way = ((at + 1) / 2) * LENGTH;
  if (way <= SIDE) return [50 - RADIUS, 14 + way];
  if (way >= LENGTH - SIDE) return [50 + RADIUS, 14 + LENGTH - way];
  const angle = Math.PI - (way - SIDE) / RADIUS;
  return [50 + Math.cos(angle) * RADIUS, 14 + SIDE + Math.sin(angle) * RADIUS];
}

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle, count } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.road, first), byWinner);
  const { last, winner, road, candy } = game;
  const over = winner !== null;
  const steps = (p: number) => (p === 0 ? candy + road : road - candy);
  const fields = Array.from({ length: road * 2 + 1 }, (_, i) => i - road);
  const size = (LENGTH / (road * 2)) * 0.43;
  const [x, y] = place(candy / road);

  const play = (value: number) => {
    const next = pull(game, value);
    playSound(next.winner !== null ? 'win' : 'good');
    vibrate(25);
    setGame(next);
  };

  return (
    <BoardLayout
      names={names}
      active={over ? winner : game.turn}
      value={(p) => num(steps(p))}
      valueLabel={(p) => count(s.stepsLeft, steps(p))}
      title={over ? winTitle([names[winner]]) : fill(s.turn, { name: names[game.turn] })}
      news={over ? s.got : last ? fill(s.pulled, { name: names[last.player], n: last.value }) : s.begin}
      over={over}
      action={<RollButton onRolled={([value]) => play(value)} />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <svg
          viewBox="0 0 100 112"
          className="h-full w-full"
          role="img"
          aria-label={fill(s.road, { a: names[0], n: steps(0), b: names[1], m: steps(1) })}
        >
          {fields.map((f) => {
            const [cx, cy] = place(f / road);
            const end = Math.abs(f) === road;
            const color = PLAYER_COLORS[f < 0 ? 0 : 1];
            return (
              <g key={f}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={end ? 9.5 : size}
                  fill={end ? color : f === 0 ? '#ffe39a' : '#fff'}
                  stroke={f === 0 || end ? INK : color}
                  strokeWidth={end ? 1.2 : 1}
                />
                {end && (
                  <text x={cx} y={cy} dy="0.36em" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
                    {num(f < 0 ? 1 : 2)}
                  </text>
                )}
              </g>
            );
          })}
          <g className="tug-candy" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <path
              d="M-4.5 0-9-3.5v7zM4.5 0 9-3.5v7z"
              fill="#ffc83d"
              stroke={INK}
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <circle r="5.3" fill="#c0392b" stroke={INK} strokeWidth="1" />
            <path
              d="M-2.5-3Q1 0-1 4.5M1.5-4.2Q4-1 2.8 3.5"
              fill="none"
              stroke="#fff"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </BoardLayout>
  );
}
