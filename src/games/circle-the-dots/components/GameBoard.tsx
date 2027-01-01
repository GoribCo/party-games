import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { besides, circle, newGame, nextDots, pointsOf, rolled, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../circle-the-dots.css';

/** One line through all neighboring dots of a group; drawn very thick, it goes around them. */
const around = (dots: number[], size: number) => {
  const at = (i: number) => `${(i % size) + 0.5} ${Math.floor(i / size) + 0.5}`;
  return dots
    .map(
      (a) =>
        `M${at(a)}h.001${besides(a, size)
          .filter((b) => b > a && dots.includes(b))
          .map((b) => `M${at(a)}L${at(b)}`)
          .join('')}`
    )
    .join('');
};

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.size, names.length, first), byWinners);
  const [chosen, setChosen] = useState<number[]>([]);
  const { size, groups, die, turn, last, winners } = game;
  const over = winners.length > 0;
  const open = die > 0 ? nextDots(game, chosen) : [];
  const owner = new Map(groups.flatMap(({ dots, player }) => dots.map((dot) => [dot, player] as const)));

  const tap = (dot: number) => {
    const all = [...chosen, dot];
    if (all.length < die) {
      playSound('tap');
      return setChosen(all);
    }
    const next = circle(game, all);
    playSound(next.winners.length > 0 ? 'win' : 'good');
    vibrate(25);
    setChosen([]);
    setGame(next);
  };
  const roll = (value: number) => {
    const next = rolled(game, value);
    if (next.winners.length > 0) playSound('win');
    else if (next.die === 0) playSound('bad');
    setGame(next);
  };

  const news = over
    ? s.end
    : die > 0
      ? chosen.length === 0
        ? count(s.tapN, die)
        : count(s.moreN, die - chosen.length)
      : last
        ? last.dots === 0
          ? fill(s.noRoom, { n: last.value })
          : fill(s.got, { name: names[last.player], n: last.dots })
        : s.rollFirst;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(pointsOf(game, p))}
      valueLabel={(p) => count(s.pointsN, pointsOf(game, p))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={news}
      over={over}
      action={
        chosen.length > 0 ? (
          <Button onClick={() => setChosen([])} wide>
            {s.clear}
          </Button>
        ) : (
          <RollButton disabled={die > 0} onRolled={([value]) => roll(value)} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
        <div className="fit-room">
          <div
            className="fit-grid circle-board"
            style={{ '--columns': size, '--rows': size, '--largest': '4.5rem' } as React.CSSProperties}
          >
            <svg
              viewBox={`0 0 ${size} ${size}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {groups.map(({ dots, player }) => (
                <g key={dots[0]}>
                  <path d={around(dots, size)} stroke={PLAYER_COLORS[player]} strokeWidth="0.88" />
                  <path d={around(dots, size)} stroke="#fff" strokeWidth="0.68" />
                  <path d={around(dots, size)} stroke={PLAYER_COLORS[player]} strokeWidth="0.68" opacity="0.35" />
                </g>
              ))}
            </svg>
            {Array.from({ length: size * size }, (_, i) => {
              const player = owner.get(i);
              if (player !== undefined)
                return (
                  <span
                    key={i}
                    role="img"
                    aria-label={fill(s.dotOf, { n: i + 1, name: names[player] })}
                    className="circle-dot circle-taken"
                  >
                    {num(player + 1)}
                  </span>
                );
              return (
                <button
                  key={i}
                  disabled={!open.includes(i)}
                  onClick={() => tap(i)}
                  aria-pressed={chosen.includes(i)}
                  aria-label={fill(s.dot, { n: i + 1 })}
                  className={`circle-dot ${chosen.includes(i) ? 'circle-chosen' : chosen.length > 0 && open.includes(i) ? 'circle-open' : ''}`}
                >
                  <i />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
