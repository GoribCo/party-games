import { useCallback, useEffect } from 'react';
import { Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import { computerMove } from '../logic/computer';
import {
  across,
  isOver,
  newGame,
  other,
  piecesOn,
  play,
  winnerOf,
  type GameConfig,
  type Move,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../swap-sides.css';
import { Board } from './Board';

const COMPUTER_MS = 900;

export function GameBoard({ config, names: people, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.board, first as Player),
    (g) => (isOver(g) ? oneOrNobody(winnerOf(g)) : null)
  );
  /** The side the computer plays, if any. */
  const computer: Player | null = people.length === 1 ? 1 : null;
  const names = computer === null ? people : [people[0], s.computer];
  const over = isOver(game);
  const winner = over ? winnerOf(game) : null;
  const thinking = !over && game.turn === computer;

  const move = useCallback(
    (to: Move) => {
      const next = play(game, to);
      const lost = isOver(next) && computer !== null && winnerOf(next) === computer;
      playSound(!isOver(next) ? 'tap' : lost ? 'bad' : 'win');
      if (isOver(next)) vibrate(40);
      setGame(next);
    },
    [game, computer, setGame]
  );
  useEffect(() => {
    if (!thinking) return;
    const timer = window.setTimeout(() => move(computerMove(game)), COMPUTER_MS);
    return () => window.clearTimeout(timer);
  }, [thinking, game, move]);

  const news = over
    ? winner === null
      ? s.drawText
      : across(game, winner) === piecesOn(game.board)
        ? s.allAcross
        : s.closer
    : game.skipped
      ? fill(s.skipped, { name: names[other(game.turn)] })
      : thinking
        ? s.thinking
        : s.howTo;

  return (
    <GameFrame onQuit={onQuit}>
      {winner !== null && winner !== computer && <Confetti />}
      {/* one screen without scrolling; on a phone held sideways the board is on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[14rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
        <ul className="grid grid-cols-2 gap-1.5 sideways:grid-cols-1">
          {([0, 1] as Player[]).map((p) => {
            const active = over ? winner === p : game.turn === p;
            return (
              <li
                key={p}
                aria-current={active || undefined}
                className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 sideways:py-1 ${active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
              >
                <span
                  className={`swap-mark swap-piece-${p}`}
                  style={{ '--piece': PLAYER_COLORS[p] } as React.CSSProperties}
                >
                  <i />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-bold">{names[p]}</span>
                <span
                  className="text-sm font-extrabold tabular-nums"
                  aria-label={fill(s.acrossN, { n: across(game, p), total: piecesOn(game.board) })}
                >
                  {num(across(game, p))}/{num(piecesOn(game.board))}
                </span>
              </li>
            );
          })}
        </ul>
        <Message
          title={
            !over
              ? fill(s.turn, { name: names[game.turn] })
              : winner === null
                ? s.draw
                : fill(s.wins, { name: names[winner] })
          }
          warn={!over && game.skipped}
        >
          {news}
        </Message>
        <Board game={game} names={names} onMove={thinking ? undefined : move} />
        {over ? (
          <div className="w-full max-w-md justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          // as high as the buttons that come here at the end, so the board keeps its size
          <p className="grid min-h-14 place-items-center text-center text-sm font-semibold text-dim sideways:min-h-26">
            {s.goal}
          </p>
        )}
      </div>
    </GameFrame>
  );
}
