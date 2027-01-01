import { Crown } from 'lucide-react';
import { PLAYER_COLORS } from '../players/playerColors';
import { useCommonTexts } from '../texts';

export interface ResultRow {
  player: number;
  won: boolean;
  /** Points or cards, with their word: "3 cards left". */
  text: string;
}

/** The end of a game: everybody in order, the winners with a crown. Many players get two columns on a phone held sideways. */
export function ResultList({ rows, names }: { rows: ResultRow[]; names: string[] }) {
  const { s, num } = useCommonTexts();
  return (
    <ol className={`result-list grid gap-1.5 ${rows.length > 4 ? 'sideways:grid-cols-2' : ''}`}>
      {rows.map(({ player, won, text }, i) => (
        <li
          key={player}
          style={{ animationDelay: `${i * 90}ms` }}
          className={`flex min-w-0 animate-rise items-center gap-3 rounded-2xl border px-3 py-2 sideways:py-1 ${won ? 'border-accent bg-accent/12' : 'border-line bg-tint'}`}
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full font-extrabold text-white sideways:h-6 sideways:w-6 sideways:text-sm"
            style={{ background: PLAYER_COLORS[player] }}
          >
            {won ? <Crown className="h-4 w-4" aria-label={s.winner} /> : num(player + 1)}
          </span>
          <span className="min-w-0 flex-1 truncate font-extrabold">{names[player]}</span>
          <span className="shrink-0 text-sm font-bold text-dim tabular-nums">{text}</span>
        </li>
      ))}
    </ol>
  );
}
