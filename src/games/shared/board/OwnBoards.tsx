import { PLAYER_COLORS } from '../players/playerColors';

interface OwnBoardsProps {
  players: number;
  /** Whose board matters now. */
  active: number;
  children: (player: number) => React.ReactNode;
}

/** For games in which everybody has a board: two people see both side by side, more people see the board of whoever is playing. */
export function OwnBoards({ players, active, children }: OwnBoardsProps) {
  const shown = players === 2 ? [0, 1] : [active];
  return (
    <div className={`grid h-full gap-2 ${shown.length === 2 ? 'grid-cols-2' : ''}`}>
      {shown.map((p) => (
        <div
          key={p}
          className={`own-board ${p === active ? 'own-board-active' : ''}`}
          style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
        >
          {children(p)}
        </div>
      ))}
    </div>
  );
}
