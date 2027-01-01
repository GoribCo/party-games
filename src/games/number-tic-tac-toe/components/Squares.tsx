import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { SUITS, SuitMark } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { BOARDS, isClosed, openSquares, type Game } from '../logic/engine';
import { TEXTS } from '../texts';

/** The colour of a square or its card, or null on the board without colours. */
export const suitOf = (game: Game, square: number) => (game.board === 'colors' ? square % BOARDS.colors.columns : null);

interface SquaresProps {
  game: Game;
  names: string[];
  /** Set while the player chooses one of the drawn cards. */
  onTake?: (square: number) => void;
}

export function Squares({ game, names, onTake }: SquaresProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const { columns, rows, boards } = BOARDS[game.board];
  const size = columns * rows;
  const open = openSquares(game);
  const nine = game.board === 'nine';
  const board = (first: number) => (
    <ul
      key={first}
      data-number={nine ? num(game.numbers[first]) : undefined}
      className={`ttt-squares ${boards > 1 ? 'ttt-one-of' : ''} ${boards > 1 && isClosed(game, first) ? 'ttt-closed' : ''}`}
      style={{ '--columns': columns, '--rows': rows } as React.CSSProperties}
    >
      {game.numbers.slice(first, first + size).map((n, i) => {
        const square = first + i;
        const owner = game.owners[square];
        const suit = suitOf(game, square);
        const canTake = open.includes(square);
        const card = nine ? fill(s.squareOf, { n, i: i + 1 }) : suit === null ? num(n) : `${s.colors[suit]} ${num(n)}`;
        return (
          <li
            key={square}
            style={{ '--x': (i % columns) + 1, '--y': Math.floor(i / columns) + 1 } as React.CSSProperties}
          >
            <button
              disabled={!canTake || !onTake}
              onClick={() => onTake?.(square)}
              className={`ttt-square ${canTake ? 'ttt-open' : ''} ${owner !== null ? 'ttt-owned' : ''} ${game.lines.flat().includes(square) ? 'ttt-line' : ''}`}
              style={
                {
                  '--owner': owner === null ? undefined : PLAYER_COLORS[owner],
                  color: owner === null && suit !== null ? SUITS[suit].color : undefined,
                } as React.CSSProperties
              }
              aria-label={owner === null ? card : fill(s.ownedBy, { card, name: names[owner] })}
            >
              {suit !== null && owner === null && <SuitMark suit={suit} className="ttt-suit" />}
              {!nine && <span className="ttt-number">{num(n)}</span>}
              {owner !== null && (
                // a ring for one player and a cross for the other
                <svg
                  viewBox="0 0 24 24"
                  className="ttt-sign"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {owner === 0 ? <circle cx="12" cy="12" r="8" /> : <path d="m5 5 14 14M19 5 5 19" />}
                </svg>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="ttt-table">
      <div className="ttt-room">
        {boards === 1 ? (
          board(0)
        ) : (
          <div className="ttt-boards" data-nine={nine || undefined}>
            {Array.from({ length: boards }, (_, b) => board(b * size))}
          </div>
        )}
      </div>
    </div>
  );
}
