import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { isOff, type Game } from '../logic/engine';
import { TEXTS } from '../texts';

/** The table: in every row two blocks with the same number, one of each player, that push each other. */
export function Rows({ game, names }: { game: Game; names: string[] }) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const place = (at: number) =>
    at === 0 ? s.middle : fill(Math.abs(at) === 1 ? s.pushedBy : s.offBy, { name: names[at > 0 ? 0 : 1] });
  return (
    <ol className="push-table" style={{ '--rows': game.rows.length } as React.CSSProperties}>
      {game.rows.map((at, row) => {
        const off = isOff(game, row);
        return (
          <li
            key={row}
            className={`push-row ${off ? 'push-off' : ''} ${game.last?.row === row ? 'push-last' : ''}`}
            aria-label={`${num(row + 1)}: ${place(at)}`}
          >
            <span
              className="push-pair"
              style={{ '--at': at, '--gap': at === 0 ? 1 : 0 } as React.CSSProperties}
              aria-hidden="true"
            >
              {[0, 1].map((p) => (
                <span key={p} className="push-block" style={{ '--piece': PLAYER_COLORS[p] } as React.CSSProperties}>
                  {num(row + 1)}
                </span>
              ))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
