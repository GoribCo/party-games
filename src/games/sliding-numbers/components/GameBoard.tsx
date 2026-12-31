import { useState } from 'react';
import { ArrowRight, Flag } from 'lucide-react';
import { BoardLayout } from '../../shared/BoardLayout';
import { MAIN_BUTTON } from '../../shared/BoardParts';
import type { PlayProps } from '../../shared/GameFlow';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { playSound, vibrate } from '../../shared/sound';
import { useGameTexts } from '../../shared/texts';
import { giveUp, isOver, newGame, nextPlayer, slide, solved, winners, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../sliding-numbers.css';

export function GameBoard({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useState(() => newGame(config.size, names.length));
  const { size, tiles, turn, results } = game;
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
  const title = over ? (best.length === 0 ? s.nobody : alone ? s.finished : winTitle(best.map((p) => names[p]))) : finished ? (own === null ? s.stopped : s.finished) : alone ? s.order : fill(s.turn, { name: names[turn] });
  const news = over && !alone && best.length > 0 ? s.fewest : finished ? (own === null ? s.nextTime : fill(s.solvedIn, { moves: count(s.moves, own) })) : count(s.moves, game.moves);

  return (
    <BoardLayout
      names={names}
      active={over ? (best.length === 1 ? best[0] : null) : turn}
      value={(p) => (p < results.length ? (results[p] === null ? '–' : num(results[p])) : p === turn ? num(game.moves) : '')}
      valueLabel={(p) => (results[p] === null ? s.stopped : count(s.moves, p < results.length ? results[p] : p === turn ? game.moves : 0))}
      title={title}
      news={news}
      over={over}
      joy={best.length > 0}
      action={
        finished ? (
          <button
            onClick={() => {
              playSound('tap');
              setGame(nextPlayer(game));
            }}
            className={MAIN_BUTTON}
          >
            {fill(s.turn, { name: names[turn + 1] ?? '' })} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : (
          <button onClick={stop} className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 font-extrabold active:scale-95 sideways:py-2">
            <Flag className="h-5 w-5" aria-hidden="true" /> {s.giveUp}
          </button>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
        <div className="fit-room">
          <div className="fit-grid slide-board" style={{ '--columns': size, '--rows': size, '--size': size, '--largest': '8rem' } as React.CSSProperties} role="group" aria-label={s.order}>
            {/* always in the order of the numbers, so that every tile keeps its button and can slide */}
            {tiles.slice(1).map((_, i) => {
              const place = tiles.indexOf(i + 1);
              const [row, column] = [Math.floor(place / size), place % size];
              return (
                <button
                  key={i}
                  disabled={finished}
                  onClick={() => move(place)}
                  aria-label={fill(s.tile, { n: i + 1, row: row + 1, column: column + 1 })}
                  className={`slide-tile ${place === i ? 'slide-right' : ''}`}
                  style={{ transform: `translate(${column * 100}%, ${row * 100}%)` }}
                >
                  <span className="fit-number">{num(i + 1)}</span>
                </button>
              );
            })}
          </div>
          {solved(tiles) && <span className="sr-only">{s.finished}</span>}
        </div>
      </div>
    </BoardLayout>
  );
}
