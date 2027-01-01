import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import { caughtBy, isOver, newGame, rolled, take, winnersOf, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../butterflies.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.size, names.length, first),
    (g) => (isOver(g) ? winnersOf(g) : null)
  );
  // a butterfly that was tapped by mistake
  const [wrong, setWrong] = useState<{ i: number; times: number } | null>(null);
  const over = isOver(game);
  const winners = winnersOf(game);
  const { dice, last } = game;

  const choose = (i: number) => {
    const next = take(game, i);
    if (next === game) {
      playSound('bad');
      return setWrong({ i, times: (wrong?.times ?? 0) + 1 });
    }
    playSound(isOver(next) ? 'win' : 'good');
    vibrate(30);
    setWrong(null);
    setGame(next);
  };
  const news = over
    ? s.allCaught
    : dice
      ? dice[0] === dice[1]
        ? s.anyOne
        : fill(s.find, { a: dice[0], b: dice[1] })
      : last
        ? fill(last.butterfly === null ? s.gone : s.caught, {
            name: names[last.player],
            a: last.dice[0],
            b: last.dice[1],
          })
        : s.start;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : game.turn}
      value={(p) => num(caughtBy(game, p))}
      valueLabel={(p) => count(s.butterfliesN, caughtBy(game, p))}
      title={
        !over
          ? fill(s.turn, { name: names[game.turn] })
          : winners.length === names.length
            ? s.itsDraw
            : winTitle(winners.map((p) => names[p]))
      }
      news={news}
      over={over}
      action={
        <RollButton
          dice={2}
          disabled={dice !== null}
          onRolled={([a, b]) => {
            const next = rolled(game, [a, b]);
            if (!next.dice) playSound('bad');
            setGame(next);
          }}
        />
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <ul className="butterflies" style={{ '--long': game.pairs.length / 3 } as React.CSSProperties}>
            {game.pairs.map(([a, b], i) => {
              const owner = game.owners[i];
              return (
                <li key={i}>
                  <button
                    key={wrong?.i === i ? wrong.times : 0}
                    disabled={!dice || owner !== null}
                    onClick={() => choose(i)}
                    aria-label={
                      owner === null ? fill(s.butterfly, { a, b }) : fill(s.butterflyOf, { a, b, name: names[owner] })
                    }
                    className={`butterfly ${owner !== null ? 'butterfly-caught' : ''} ${wrong?.i === i ? 'shake-no' : ''}`}
                    style={
                      owner === null
                        ? undefined
                        : ({ '--wing': PLAYER_COLORS[owner], '--on-wing': '#fff' } as React.CSSProperties)
                    }
                  >
                    <Butterfly a={num(a)} b={num(b)} owner={owner === null ? null : num(owner + 1)} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </BoardLayout>
  );
}

/** Two numbers on two wings, and the number of the player who caught it. */
function Butterfly({ a, b, owner }: { a: string; b: string; owner: string | null }) {
  return (
    <svg viewBox="0 0 64 56" className="h-full w-full" aria-hidden="true">
      <g fill="var(--wing)" stroke="#17203a" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M31 30C26 8 6 2 4 14s6 20 27 18z" />
        <path d="M33 30C38 8 58 2 60 14s-6 20-27 18z" />
        <path d="M31 31C18 32 9 38 13 47s16 4 18-10z" />
        <path d="M33 31c13 1 22 7 18 16s-16 4-18-10z" />
      </g>
      <path d="M32 21v24" stroke="#17203a" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M31 19C30 12 27 9 23 8M33 19c1-7 4-10 8-11"
        fill="none"
        stroke="#17203a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g fill="var(--on-wing)" fontSize="17" fontWeight="700" textAnchor="middle" className="font-display">
        <text x="16" y="25">
          {a}
        </text>
        <text x="48" y="25">
          {b}
        </text>
      </g>
      {owner !== null && (
        <g>
          <circle cx="32" cy="46" r="8" fill="#fff" stroke="var(--wing)" strokeWidth="1.5" />
          <text x="32" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#17203a">
            {owner}
          </text>
        </g>
      )}
    </svg>
  );
}
