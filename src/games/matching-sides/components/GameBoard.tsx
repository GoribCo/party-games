import { useState } from 'react';
import { ArrowRight, Flag } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import {
  giveUp,
  matches,
  newGame,
  nextPlayer,
  PLACES,
  SIZE,
  swap,
  TOUCHES,
  turnTile,
  winnersOf,
  type Game,
  type GameConfig,
  type Tile,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../matching-sides.css';

/** Top, right, bottom and left: the triangle of each side, and the middle of its sign. */
const SIDES = [
  { points: '0,0 100,0 50,50', x: 50, y: 19 },
  { points: '100,0 100,100 50,50', x: 81, y: 50 },
  { points: '100,100 0,100 50,50', x: 50, y: 81 },
  { points: '0,100 0,0 50,50', x: 19, y: 50 },
];

const TilePicture = ({ tile }: { tile: Tile }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    {SIDES.map(({ points, x, y }, i) => (
      <g key={i}>
        <polygon points={points} fill={SUITS[tile[i]].color} stroke="#fff" strokeWidth="2" />
        <g transform={`translate(${x - 9} ${y - 9}) scale(0.75)`} fill="#fff">
          {SUITS[tile[i]].shape}
        </g>
      </g>
    ))}
  </svg>
);

export function GameBoard({ config, names, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule),
    (g) => (g.results.length === names.length ? winnersOf(g.results) : null)
  );
  const [chosen, setChosen] = useState<number | null>(null);
  const { tiles, turn, results, moves } = game;
  const finished = results.length > turn;
  const over = results.length === names.length;
  const best = over ? winnersOf(results) : [];
  const alone = names.length === 1;
  const pairs = matches(tiles);

  const show = (next: Game) => {
    playSound(next.results.length > turn ? 'win' : matches(next.tiles).length > pairs.length ? 'good' : 'tap');
    vibrate(10);
    setGame(next);
    if (next.results.length > turn) setChosen(null);
  };
  const tap = (at: number) => {
    if (config.rule === 'turn' || chosen === at) return show(turnTile(game, at));
    if (chosen === null) {
      playSound('tap');
      return setChosen(at);
    }
    show(swap(game, chosen, at));
    setChosen(null);
  };
  const stop = () => {
    if (!window.confirm(s.stopAsk)) return;
    playSound('bad');
    setChosen(null);
    setGame(giveUp(game));
  };

  const own = results[turn];
  const done = own === null ? s.stopped : s.finished;
  const title = over
    ? best.length === 0
      ? s.nobody
      : alone
        ? s.finished
        : winTitle(best.map((p) => names[p]))
    : finished
      ? done
      : alone
        ? fill(s.matched, { n: pairs.length, all: TOUCHES.length })
        : fill(s.turn, { name: names[turn] });
  const news =
    over && !alone && best.length > 0
      ? s.fewest
      : finished
        ? own === null
          ? s.nextTime
          : fill(s.solvedIn, { moves: count(s.moves, own) })
        : config.rule === 'turn'
          ? s.howTurn
          : s.howAll;

  return (
    <BoardLayout
      names={names}
      active={over ? (best.length === 1 ? best[0] : null) : turn}
      value={(p) => (p < results.length ? (results[p] === null ? '–' : num(results[p])) : p === turn ? num(moves) : '')}
      valueLabel={(p) =>
        results[p] === null ? s.stopped : count(s.moves, p < results.length ? results[p] : p === turn ? moves : 0)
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
            className="fit-grid sides-board"
            style={{ '--columns': SIZE, '--rows': SIZE, '--largest': '9rem' } as React.CSSProperties}
          >
            {Array.from({ length: PLACES }, (_, at) => {
              const [a, b, c, d] = tiles[at].map((color) => s.suits[color]);
              return (
                <button
                  key={at}
                  disabled={finished}
                  onClick={() => tap(at)}
                  aria-pressed={config.rule === 'all' ? chosen === at : undefined}
                  aria-label={fill(s.tile, { n: at + 1, a, b, c, d })}
                  className={`sides-tile ${chosen === at ? 'sides-chosen' : ''}`}
                >
                  <TilePicture tile={tiles[at]} />
                </button>
              );
            })}
            {pairs.map(({ a, sideA }) => (
              <span
                key={`${a}-${sideA}`}
                className="sides-check"
                aria-hidden="true"
                style={
                  {
                    '--x': (a % SIZE) + (sideA === 1 ? 1 : 0.5),
                    '--y': Math.floor(a / SIZE) + (sideA === 1 ? 0.5 : 1),
                  } as React.CSSProperties
                }
              >
                ✓
              </span>
            ))}
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
