import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import {
  isFree,
  leaveStones,
  movePiece,
  movesOf,
  moveStone,
  newGame,
  nextSquares,
  SIZE,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../l-game.css';

const at = (square: number) => ({ x: (square % SIZE) + 0.5, y: Math.floor(square / SIZE) + 0.5 });

/** An L as one thick line through its squares; the line goes back where the L has its corner. */
function Piece({ squares, player, label, old }: { squares: number[]; player: number; label: string; old: boolean }) {
  const pairs = squares.flatMap((a) =>
    squares.filter((b) => b === a + SIZE || (b === a + 1 && b % SIZE > 0)).map((b) => [a, b])
  );
  const middle = squares.find((a) => pairs.filter((pair) => pair.includes(a)).length === 2)!;
  const color = PLAYER_COLORS[player];
  return (
    <g className={old ? 'l-old' : ''}>
      <path
        d={pairs.map(([a, b]) => `M${at(a).x} ${at(a).y}L${at(b).x} ${at(b).y}`).join('')}
        stroke={color}
        strokeWidth="0.78"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text {...at(middle)} dy="0.16" textAnchor="middle" fontSize="0.46" fontWeight="800" fill="#fff">
        {label}
      </text>
    </g>
  );
}

export function GameBoard({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(first), byWinners);
  const [chosen, setChosen] = useState<number[]>([]);
  const [stone, setStone] = useState<number | null>(null);
  const { turn, step, winners, pieces, stones } = game;
  const over = winners.length > 0;
  const room = [0, 1].map((p) => movesOf(game, p).length);
  const open = over
    ? []
    : step === 'piece'
      ? nextSquares(game, chosen)
      : stone === null
        ? []
        : Array.from({ length: SIZE * SIZE }, (_, i) => i).filter((i) => isFree(game, i));

  const show = (next: Game, sound: 'tap' | 'good' = 'tap') => {
    playSound(next.winners.length > 0 ? 'win' : sound);
    vibrate(20);
    setChosen([]);
    setStone(null);
    setGame(next);
  };
  const tap = (square: number) => {
    if (step === 'stone') return stone === null ? undefined : show(moveStone(game, stone, square));
    if (chosen.includes(square)) return setChosen(chosen.filter((i) => i !== square));
    const all = [...chosen, square];
    if (all.length === 4) return show(movePiece(game, all), 'good');
    playSound('tap');
    setChosen(all);
  };

  const news = over
    ? room[turn] === 0
      ? fill(s.stuck, { name: names[turn] })
      : s.longGame
    : step === 'stone'
      ? stone === null
        ? s.stone
        : s.stoneTo
      : chosen.length === 0
        ? s.choose
        : count(s.more4, 4 - chosen.length);

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(room[p])}
      valueLabel={(p) => count(s.places, room[p])}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={news}
      over={over}
      action={
        step === 'stone' ? (
          <Button onClick={() => show(leaveStones(game))} wide>
            {s.leave}
          </Button>
        ) : (
          <Button onClick={() => setChosen([])} disabled={chosen.length === 0} wide>
            {s.clear}
          </Button>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
        <div className="fit-room">
          <div
            className="fit-grid l-board"
            style={{ '--columns': SIZE, '--rows': SIZE, '--largest': '8rem' } as React.CSSProperties}
          >
            {Array.from({ length: SIZE * SIZE }, (_, i) => {
              const owner = pieces.findIndex((piece) => piece.includes(i));
              const isStone = (stones as number[]).includes(i);
              const mark = chosen.includes(i) ? 'l-chosen' : open.includes(i) ? 'l-can' : '';
              if (isStone && step === 'stone' && !over)
                return (
                  <button
                    key={i}
                    onClick={() => setStone((stones as number[]).indexOf(i))}
                    aria-label={fill(s.stoneOn, { n: i + 1 })}
                    aria-pressed={stone !== null && stones[stone] === i}
                    className="l-square l-can"
                  />
                );
              return (
                <button
                  key={i}
                  disabled={!open.includes(i) && !chosen.includes(i)}
                  onClick={() => tap(i)}
                  aria-pressed={chosen.includes(i)}
                  aria-label={
                    isStone
                      ? fill(s.stoneOn, { n: i + 1 })
                      : fill(owner < 0 ? s.square : s.pieceOn, { n: i + 1, name: names[owner] ?? '' })
                  }
                  className={`l-square ${mark}`}
                />
              );
            })}
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="l-drawing" fill="none" aria-hidden="true">
              {pieces.map((squares, p) => (
                <Piece key={p} squares={squares} player={p} label={num(p + 1)} old={p === turn && chosen.length > 0} />
              ))}
              {chosen.map((i) => (
                <circle key={i} cx={at(i).x} cy={at(i).y} r="0.16" fill={PLAYER_COLORS[turn]} />
              ))}
              {stones.map((i, n) => (
                <circle
                  key={n}
                  cx={at(i).x}
                  cy={at(i).y}
                  r="0.32"
                  fill="#e9b949"
                  stroke={stone === n ? '#17203a' : '#a8690a'}
                  strokeWidth={stone === n ? 0.09 : 0.04}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
