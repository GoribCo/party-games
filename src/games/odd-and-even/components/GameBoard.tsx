import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useSideways } from '@/games/shared/board/useSideways';
import { byWinner, useKept } from '@/games/shared/flow/useKept';
import { circlesIn, draw, newGame, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../odd-and-even.css';

const STAR = 'M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7L12 17.7 5.7 21.1 7 14.1 1.8 9.2l7.1-.9z';

/** The circles of a triangle from its long side to its tip: how far along, and how far from the long side. */
const triangle = (rows: number) =>
  Array.from({ length: rows }, (_, row) =>
    Array.from({ length: rows - row }, (_, i) => ({ along: i + row / 2, deep: row * 0.9 }))
  ).flat();

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const sideways = useSideways();
  const [game, setGame] = useKept(() => newGame(config.rows, first), byWinner);
  const { rows, colored, last, winner, turn } = game;
  const over = winner !== null;
  const all = circlesIn(rows);
  const length = 2 * rows * 0.9 + 1.2;
  /** One triangle above the star and one below it, or on a phone held sideways left and right of it. */
  const at = (along: number, deep: number) =>
    (sideways ? { '--x': deep, '--y': along } : { '--x': along, '--y': deep }) as React.CSSProperties;

  const drawOne = () => {
    const next = draw(game);
    playSound(next.winner !== null ? 'win' : 'good');
    vibrate(20);
    setGame(next);
  };
  const words = [s.odd, s.even];

  return (
    <BoardLayout
      names={names.map((name, p) => `${name} · ${words[p]}`)}
      active={over ? winner : turn}
      value={(p) => num(Math.min(colored[p], all))}
      valueLabel={(p) => fill(s.side, { side: words[p], n: Math.min(colored[p], all), all })}
      title={over ? winTitle([names[winner]]) : fill(s.turn, { name: names[turn] })}
      news={
        over
          ? s.toStar
          : last
            ? fill(last.side === 0 ? s.isOdd : s.isEven, { n: last.card, name: names[last.side] })
            : s.first
      }
      over={over}
      action={
        <DrawButton
          cards={[last ? last.card : null]}
          color={last ? PLAYER_COLORS[last.side] : undefined}
          onDraw={drawOne}
        />
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        <div className="fit-room">
          <div
            className="fit-grid"
            style={
              {
                '--columns': sideways ? length : rows,
                '--rows': sideways ? rows : length,
                '--largest': '4.5rem',
                gridTemplateColumns: 'auto',
                gridAutoRows: 'auto',
              } as React.CSSProperties
            }
          >
            <div
              className="odd-board"
              style={{
                width: `calc(var(--cell) * ${sideways ? length : rows})`,
                height: `calc(var(--cell) * ${sideways ? rows : length})`,
              }}
            >
              {[0, 1].map((p) => (
                <div
                  key={p}
                  style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
                  role="img"
                  aria-label={fill(s.side, { side: words[p], n: Math.min(colored[p], all), all })}
                >
                  {triangle(rows).map(({ along, deep }, i) => (
                    <span key={i} className="odd-circle" style={at(along, p === 0 ? deep : length - 1 - deep)}>
                      <i className={i < colored[p] ? 'odd-on' : ''} />
                    </span>
                  ))}
                </div>
              ))}
              <span className="odd-star" style={at((rows - 1) / 2, (length - 1) / 2)}>
                <svg
                  viewBox="0 0 24 24"
                  fill={over ? PLAYER_COLORS[winner] : '#e9b949'}
                  stroke="#fff"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={STAR} />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </BoardLayout>
  );
}
