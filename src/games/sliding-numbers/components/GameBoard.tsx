import { ArrowRight, Flag } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { SuitMark, SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import { columnOf, DISC, giveUp, isOver, newGame, nextPlayer, slide, winners, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../sliding-numbers.css';

export function GameBoard({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, config.size, names.length),
    (g) => (isOver(g) ? winners(g) : null)
  );
  const { rule, size, tiles, turn, results } = game;
  const order = s.orders[rule];
  /** Roofs above the board take half a row. */
  const roof = rule === 'columns' ? 0.5 : 0;
  const over = isOver(game);
  const finished = results.length > turn;
  const best = winners(game);
  const alone = names.length === 1;

  const move = (place: number) => {
    const next = slide(game, place);
    if (next === game) return;
    playSound(next.results.length > turn ? 'win' : 'tap');
    vibrate(10);
    setGame(next);
  };
  const stop = () => {
    if (!window.confirm(s.stopAsk)) return;
    playSound('bad');
    setGame(giveUp(game));
  };
  const own = results[turn];
  const title = over
    ? best.length === 0
      ? s.nobody
      : alone
        ? s.finished
        : winTitle(best.map((p) => names[p]))
    : finished
      ? own === null
        ? s.stopped
        : s.finished
      : alone
        ? order
        : fill(s.turn, { name: names[turn] });
  const news =
    over && !alone && best.length > 0
      ? s.fewest
      : finished
        ? own === null
          ? s.nextTime
          : fill(s.solvedIn, { moves: count(s.moves, own) })
        : names.length > 1 && game.moves === 0
          ? order
          : count(s.moves, game.moves);

  return (
    <BoardLayout
      names={names}
      active={over ? (best.length === 1 ? best[0] : null) : turn}
      value={(p) =>
        p < results.length ? (results[p] === null ? '–' : num(results[p])) : p === turn ? num(game.moves) : ''
      }
      valueLabel={(p) =>
        results[p] === null ? s.stopped : count(s.moves, p < results.length ? results[p] : p === turn ? game.moves : 0)
      }
      title={title}
      news={news}
      over={over}
      joy={best.length > 0}
      action={
        finished ? (
          <Button
            onClick={() => {
              playSound('tap');
              setGame(nextPlayer(game));
            }}
            wide
          >
            {fill(s.turn, { name: names[turn + 1] ?? '' })} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : (
          <Button onClick={stop} tone="outline" size="medium">
            <Flag className="h-5 w-5" aria-hidden="true" /> {s.giveUp}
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
            className="fit-grid slide-board"
            style={
              {
                '--columns': size,
                '--rows': size + roof,
                '--roof': roof,
                '--size': size,
                '--largest': '8rem',
              } as React.CSSProperties
            }
            role="group"
            aria-label={order}
          >
            {rule === 'columns' &&
              Array.from({ length: size }, (_, column) => (
                <span
                  key={`roof-${column}`}
                  role="img"
                  aria-label={s.suits[column]}
                  className="slide-roof"
                  style={{ '--column': column, '--suit': SUITS[column].color } as React.CSSProperties}
                >
                  <SuitMark suit={column} className="slide-roof-mark" />
                </span>
              ))}
            {rule === 'disc' && (
              <span
                role="img"
                aria-label={fill(s.goal, {
                  row: Math.floor(game.goals[turn] / size) + 1,
                  column: (game.goals[turn] % size) + 1,
                })}
                className="slide-goal"
                style={{
                  transform: `translate(${(game.goals[turn] % size) * 100}%, ${Math.floor(game.goals[turn] / size) * 100}%)`,
                }}
              />
            )}
            {/* always in the order of the numbers, so that every tile keeps its button and can slide */}
            {tiles.slice(1).map((_, i) => {
              const place = tiles.indexOf(i + 1);
              const [row, column] = [Math.floor(place / size), place % size];
              const suit = columnOf(i + 1, size);
              const right = rule === 'numbers' ? place === i : rule === 'columns' && column === suit;
              const label =
                rule === 'numbers' ? s.tile : rule === 'columns' ? s.signTile : i + 1 === DISC ? s.disc : s.plainTile;
              return (
                <button
                  key={i}
                  disabled={finished}
                  onClick={() => move(place)}
                  aria-label={fill(label, { n: i + 1, sign: s.suits[suit], row: row + 1, column: column + 1 })}
                  className={`slide-tile ${right ? 'slide-right' : ''} ${rule === 'disc' ? 'slide-plain' : ''}`}
                  style={{ transform: `translate(${column * 100}%, ${row * 100}%)` }}
                >
                  {rule === 'numbers' ? (
                    <span className="fit-number">{num(i + 1)}</span>
                  ) : (
                    <span>
                      {rule === 'columns' ? (
                        <SuitMark suit={suit} className="slide-sign" />
                      ) : (
                        i + 1 === DISC && <i className="slide-disc" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
