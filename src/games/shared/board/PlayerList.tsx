import { PLAYER_COLORS } from '../players/playerColors';
import { useCommonTexts } from '../texts';

interface PlayerListProps {
  names: string[];
  /** Whose turn it is, or who has won. */
  active: number | null;
  /** What each player has so far, such as "2/3". */
  value: (player: number) => string;
  /** The same in words, for people who listen to the screen. */
  valueLabel: (player: number) => string;
}

/** Everybody in the game in one or two rows; the one whose turn it is stands out. On a phone held sideways, two columns beside the board. */
export function PlayerList({ names, active, value, valueLabel }: PlayerListProps) {
  const { num } = useCommonTexts();
  const n = names.length;
  return (
    <ul
      className={`grid gap-1.5 ${n === 1 ? 'grid-cols-1' : n === 2 || n === 4 ? 'grid-cols-2' : 'grid-cols-3'} ${n > 3 ? 'sideways:grid-cols-2' : 'sideways:grid-cols-1'}`}
    >
      {names.map((name, p) => (
        <li
          key={p}
          aria-current={active === p || undefined}
          className={`flex min-w-0 items-center gap-1.5 rounded-xl border px-2 py-1.5 transition-colors duration-300 sideways:py-1 ${active === p ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold text-white ${active === p ? 'animate-bump' : ''}`}
            style={{ background: PLAYER_COLORS[p] }}
          >
            {num(p + 1)}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-bold">{name}</span>
          <span
            key={value(p)}
            className="shrink-0 animate-bump text-sm font-extrabold tabular-nums"
            aria-label={valueLabel(p)}
          >
            {value(p)}
          </span>
        </li>
      ))}
    </ul>
  );
}
