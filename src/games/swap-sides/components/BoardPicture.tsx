import { PLAYER_COLORS } from '../../shared/playerColors';
import { sizeOf, type Board } from '../logic/boards';

/** The lines of a board. `turned` puts the left side at the bottom, for screens that are taller than wide. */
export function BoardLines({ board, turned = false, className }: { board: Board; turned?: boolean; className?: string }) {
  const [w, h] = sizeOf(board);
  const at = (place: number) => {
    const [x, y] = board.places[place];
    return turned ? `${y + 0.5},${w - x - 0.5}` : `${x + 0.5},${y + 0.5}`;
  };
  return (
    <svg viewBox={turned ? `0 0 ${h} ${w}` : `0 0 ${w} ${h}`} className={className} aria-hidden="true">
      {board.lines.map((line) => (
        <polyline key={line.join()} points={line.map(at).join(' ')} fill="none" stroke="currentColor" strokeWidth="0.09" strokeLinejoin="round" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** A small picture of a board with its pieces, for choosing one. */
export function BoardPicture({ board }: { board: Board }) {
  const [w, h] = sizeOf(board);
  return (
    <span className="relative block text-ink/35" style={{ aspectRatio: `${w} / ${h}`, width: `min(100%, ${(4.2 * w) / h}rem)` }}>
      <BoardLines board={board} className="h-full w-full" />
      <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {board.places.map(([x, y], place) => {
          const player = board.homes.findIndex((home) => home.includes(place));
          return <circle key={place} cx={x + 0.5} cy={y + 0.5} r={player < 0 ? 0.17 : 0.36} fill={player < 0 ? 'currentColor' : PLAYER_COLORS[player]} />;
        })}
      </svg>
    </span>
  );
}
