import { PLAYER_COLORS } from '../../shared/playerColors';
import { SUITS, SuitMark } from '../../shared/suits';
import { useGameTexts } from '../../shared/texts';
import { BOARDS, type Game } from '../logic/engine';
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
  const { columns, rows } = BOARDS[game.board];
  return (
    <div className="ttt-table">
      <div className="ttt-room">
        <ul className="ttt-squares" style={{ '--columns': columns, '--rows': rows } as React.CSSProperties}>
          {game.numbers.map((n, square) => {
            const owner = game.owners[square];
            const suit = suitOf(game, square);
            const open = game.drawn.includes(square);
            const card = suit === null ? num(n) : `${s.colors[suit]} ${num(n)}`;
            return (
              <li key={square} style={{ '--x': (square % columns) + 1, '--y': Math.floor(square / columns) + 1 } as React.CSSProperties}>
                <button
                  disabled={!open || !onTake}
                  onClick={() => onTake?.(square)}
                  className={`ttt-square ${open ? 'ttt-open' : ''} ${owner !== null ? 'ttt-owned' : ''} ${game.line?.includes(square) ? 'ttt-line' : ''}`}
                  style={{ '--owner': owner === null ? undefined : PLAYER_COLORS[owner], color: owner === null && suit !== null ? SUITS[suit].color : undefined } as React.CSSProperties}
                  aria-label={owner === null ? card : fill(s.ownedBy, { card, name: names[owner] })}
                >
                  {suit !== null && owner === null && <SuitMark suit={suit} className="ttt-suit" />}
                  <span className="ttt-number">{num(n)}</span>
                  {owner !== null && (
                    // a ring for one player and a cross for the other
                    <svg viewBox="0 0 24 24" className="ttt-sign" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">
                      {owner === 0 ? <circle cx="12" cy="12" r="8" /> : <path d="m5 5 14 14M19 5 5 19" />}
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
