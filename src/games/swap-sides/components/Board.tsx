import { useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { BOARDS, sizeOf, type Place } from '../logic/boards';
import { goalOf, isOver, movesOf, type Game, type Move, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { BoardLines } from './BoardPicture';

interface BoardProps {
  game: Game;
  names: string[];
  /** Absent while the computer thinks. */
  onMove?: (move: Move) => void;
}

/** The board, turned upright where the screen is taller than wide: then the first player sits at the bottom. */
export function Board({ game, names, onMove }: BoardProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const board = BOARDS[game.board];
  const [w, h] = sizeOf(board);
  const moves = onMove && !isOver(game) ? movesOf(game, game.turn) : [];
  const [picked, setPicked] = useState<{ move: number; piece: number } | null>(null);
  // a choice counts only for the move it was made in; with one piece able to move there is nothing to choose
  const movable = [...new Set(moves.map((m) => m.piece))];
  const piece =
    picked?.move === game.moves && movable.includes(picked.piece)
      ? picked.piece
      : movable.length === 1
        ? movable[0]
        : null;
  const targets = moves.filter((m) => m.piece === piece);
  const at = (place: Place) =>
    ({ '--x': board.places[place][0] + 0.5, '--y': board.places[place][1] + 0.5 }) as React.CSSProperties;

  return (
    <div className="swap-table">
      <div className="swap-room">
        <div className="swap-board" style={{ '--w': w, '--h': h } as React.CSSProperties}>
          <BoardLines board={board} className="swap-lines swap-wide" />
          <BoardLines board={board} turned className="swap-lines swap-tall" />
          {board.places.map((_, place) => {
            // the outer places have the colour of the player who has to get there
            const goal = ([0, 1] as Player[]).find((p) => goalOf(board, p).includes(place));
            const move = targets.find((m) => m.to === place);
            const style = {
              ...at(place),
              ...(goal !== undefined && { '--goal': PLAYER_COLORS[goal] }),
            } as React.CSSProperties;
            return move ? (
              <button
                key={place}
                className="swap-place swap-target"
                style={style}
                aria-label={fill(s.moveTo, { n: place + 1 })}
                onClick={() => onMove?.(move)}
              />
            ) : (
              <span key={place} className="swap-place" style={style} />
            );
          })}
          {([0, 1] as Player[]).map((player) =>
            game.pieces[player].map((place, i) => {
              const mine = player === game.turn && movable.includes(i);
              return (
                <button
                  key={`${player}-${i}`}
                  className={`swap-piece swap-piece-${player} ${mine ? 'swap-movable' : ''} ${mine && piece === i ? 'swap-picked' : ''}`}
                  style={{ ...at(place), '--piece': PLAYER_COLORS[player] } as React.CSSProperties}
                  disabled={!mine}
                  aria-label={fill(s.pieceOn, { name: names[player], n: place + 1 })}
                  aria-pressed={mine ? piece === i : undefined}
                  onClick={() => setPicked({ move: game.moves, piece: i })}
                >
                  <i />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
