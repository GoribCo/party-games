import { Lock, LockOpen } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { draw, foundOf, newGame, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../secret-code.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.digits, names.length, first), byWinners);
  const { code, found, last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 900);
  const active = over && names.length > 2 ? winners[0] : shown;

  const drawOne = () => {
    const next = draw(game);
    playSound(next.winners.length > 0 ? 'win' : next.last!.place === null ? 'tap' : 'good');
    vibrate(next.last!.place === null ? 15 : 40);
    setGame(next);
  };

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => `${num(foundOf(game, p))}/${num(code.length)}`}
      valueLabel={(p) => fill(s.has, { n: foundOf(game, p), all: code.length })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={
        over
          ? s.open
          : last
            ? fill(last.place === null ? s.away : s.fits, { n: last.card, name: names[last.player] })
            : s.drawFirst
      }
      over={over}
      action={<DrawButton cards={[last ? last.card : null]} disabled={shown !== game.turn} onDraw={drawOne} />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="code-table">
        <div className="code-safe">
          {over ? <LockOpen aria-hidden="true" /> : <Lock aria-hidden="true" />}
          {code.map((digit) => (
            <span key={digit}>{num(digit)}</span>
          ))}
        </div>
        <OwnBoards players={names.length} active={active}>
          {(p) => (
            <div className="fit-room">
              <ol
                className="fit-grid"
                style={
                  { '--columns': 2, '--rows': Math.ceil(code.length / 2), '--largest': '7rem' } as React.CSSProperties
                }
              >
                {code.map((digit, i) => (
                  <li
                    key={digit}
                    aria-label={fill(found[p][i] ? s.laid : s.missing, { n: digit })}
                    className={`code-slot ${found[p][i] ? 'code-laid' : ''}`}
                  >
                    <span className="fit-number">{num(digit)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </OwnBoards>
      </div>
    </BoardLayout>
  );
}
