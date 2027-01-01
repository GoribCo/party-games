import { useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { useSideways } from '@/games/shared/board/useSideways';
import { BOARDS } from '../logic/boards';
import { movesOf, type Game, type Move } from '../logic/engine';
import { TEXTS } from '../texts';

interface BoardProps {
  game: Game;
  names: string[];
  /** Absent while the computer thinks. */
  onMove?: (move: Move) => void;
}

/** The board: the first player at the bottom, or on the left of a phone held sideways. */
export function Board({ game, names, onMove }: BoardProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const sideways = useSideways();
  const [picked, setPicked] = useState<{ move: number; from: number } | null>(null);
  const { places, lines, rows } = BOARDS[game.board];
  const moves = onMove && !game.end ? movesOf(game) : [];
  const movable = new Set(moves.map((m) => m.from));
  // a choice counts only for the move it was made in; a jumping piece is chosen already
  const from = game.jumping ?? (picked?.move === game.moves && movable.has(picked.from) ? picked.from : null);
  const [w, h] = sideways ? [rows, 5] : [5, rows];
  const at = (place: number) => (sideways ? [rows - 1 - places[place][1], places[place][0]] : places[place]);
  const spot = (place: number) => ({ '--x': at(place)[0] + 0.5, '--y': at(place)[1] + 0.5 }) as React.CSSProperties;
  const words = (place: number) => ({ row: places[place][1] + 1, column: places[place][0] + 1 });
  const { last } = game;

  return (
    <div className="board-table">
      <div className="fit-room">
        <div className="guti-board" style={{ '--w': w, '--h': h } as React.CSSProperties}>
          <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="guti-lines" aria-hidden="true">
            {lines.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={at(a)[0] + 0.5} y1={at(a)[1] + 0.5} x2={at(b)[0] + 0.5} y2={at(b)[1] + 0.5} />
            ))}
          </svg>
          {places.map((_, place) => (
            <span key={place} className="guti-dot" style={spot(place)} />
          ))}
          {last && <span className="guti-from" style={spot(last.from)} />}
          {last && last.over !== null && (
            <span
              key={`gone-${game.moves}`}
              className="guti-gone"
              style={{ ...spot(last.over), '--piece': PLAYER_COLORS[1 - last.player] } as React.CSSProperties}
            />
          )}
          {game.places.map((owner, place) => {
            if (owner === null) return null;
            const mine = movable.has(place);
            const moved = last?.to === place;
            const way =
              moved &&
              ({
                '--dx': at(last.from)[0] - at(place)[0],
                '--dy': at(last.from)[1] - at(place)[1],
              } as React.CSSProperties);
            return (
              <button
                key={moved ? `moved-${game.moves}` : place}
                className={`guti guti-${owner} ${mine ? 'guti-mine' : ''} ${from === place ? 'guti-picked' : ''} ${moved ? 'guti-moved' : ''}`}
                style={{ ...spot(place), ...way, '--piece': PLAYER_COLORS[owner] } as React.CSSProperties}
                disabled={!mine}
                aria-pressed={mine ? from === place : undefined}
                aria-label={fill(s.pieceOn, { name: names[owner], ...words(place) })}
                onClick={() => setPicked({ move: game.moves, from: place })}
              >
                <i />
              </button>
            );
          })}
          {moves
            .filter((m) => m.from === from)
            .map((move) => (
              <button
                key={`to-${move.to}`}
                className={`guti-to ${move.over !== null ? 'guti-take' : ''}`}
                style={spot(move.to)}
                aria-label={fill(move.over === null ? s.goTo : s.jumpTo, words(move.to))}
                onClick={() => onMove?.(move)}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
