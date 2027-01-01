import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { draw, DRAWN, newGame, PLACES, put, ROUNDS, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../countdown.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  const { rows, starts, card, last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 1100);
  const active = over && names.length > 2 ? winners[0] : shown;

  const show = (next: Game) => {
    playSound(next.winners.length > 0 ? 'win' : next.card !== null || next.last!.laid === 0 ? 'tap' : 'good');
    vibrate(20);
    setGame(next);
  };
  const news = over
    ? rows.some((row) => row.length === PLACES)
      ? s.bottom
      : s.lastRound
    : card !== null
      ? fill(s.question, { n: card })
      : last
        ? last.laid > 0
          ? count(s.laidN, last.laid, { name: names[last.player] })
          : config.rule === 'next'
            ? fill(s.nothing, { name: names[last.player] })
            : fill(s.away, { name: names[last.player], n: last.cards[0] })
        : config.rule === 'next'
          ? s.startsNext
          : s.startsAny;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => `${num(rows[p].length)}/${num(PLACES)}`}
      valueLabel={(p) => fill(s.has, { n: rows[p].length, all: PLACES })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={over || card !== null ? news : `${news} ${fill(s.roundOf, { n: game.rounds + 1, all: ROUNDS })}`}
      over={over}
      action={
        <DrawButton
          cards={card !== null ? [card] : (last?.cards ?? Array(DRAWN[config.rule]).fill(null))}
          disabled={shown !== game.turn}
          onDraw={() => show(draw(game))}
        >
          {card !== null ? (
            <>
              <Button onClick={() => show(put(game, true))} wide className="px-2!">
                {s.lay}
              </Button>
              <Button onClick={() => show(put(game, false))} wide className="bg-ink/15! px-2! text-ink!">
                {s.putAway}
              </Button>
            </>
          ) : config.rule === 'next' ? (
            <Button onClick={() => show(draw(game))} disabled={shown !== game.turn} wide className="px-2! text-base!">
              {s.drawThree}
            </Button>
          ) : null}
        </DrawButton>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <div className="fit-room">
            <ol
              className="fit-grid"
              style={{ '--columns': 3, '--rows': PLACES, '--largest': '5.5rem' } as React.CSSProperties}
            >
              {Array.from({ length: PLACES }, (_, i) => {
                const laid = rows[p][i];
                const wanted = config.rule === 'next' ? num(starts[p] - i) : '';
                return (
                  <li
                    key={i}
                    className={`down-step ${laid !== undefined ? 'down-laid' : i === rows[p].length ? 'down-next' : ''}`}
                    style={{ gridColumn: '1 / 2', '--step': i } as React.CSSProperties}
                    aria-label={
                      laid === undefined ? fill(s.stepFree, { n: i + 1 }) : fill(s.stepOf, { n: i + 1, card: laid })
                    }
                  >
                    <span className="fit-number">{laid !== undefined ? num(laid) : wanted}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
