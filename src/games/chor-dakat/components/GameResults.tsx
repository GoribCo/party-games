import { Home, RotateCcw, Trophy } from 'lucide-react';
import { ranking, type Game, type Seat } from '../logic/engine';
import { nameWidth } from '@/games/shared/texts';
import { useTexts } from '../texts';
import { PlayerBadge } from './Chit';

interface GameResultsProps {
  game: Game;
  seats: Seat[];
  onPlayAgain: () => void;
  onNewGame: () => void;
}

/** The score sheet, as it is kept on paper: a column for each player and a row for each round. */
export function GameResults({ game, seats, onPlayAgain, onNewGame }: GameResultsProps) {
  const { s, fill, num } = useTexts();
  const ranked = ranking(game);
  const winners = ranked.filter((r) => r.place === 1);
  const total = (p: number) => ranked.find((r) => r.player === p)!;

  return (
    <div className="min-h-(--screen) bg-paper px-4 py-6 text-ink">
      <div className="mx-auto flex max-w-lg flex-col gap-5">
        <div className="text-center animate-bannerIn">
          <Trophy className="mx-auto h-9 w-9 text-accent" aria-hidden="true" />
          <h1 className="mt-1 font-display text-3xl leading-tight font-bold wrap-break-word">
            {fill(winners.length > 1 ? s.winTogether : s.wins, {
              name: winners.map((w) => seats[w.player].name).join(' & '),
            })}
          </h1>
          <p className="font-semibold text-dim">{fill(s.points, { n: winners[0].total })}</p>
        </div>

        <table className="w-full table-fixed border-collapse overflow-hidden rounded-md bg-[#fdfcf7] text-center text-[#17203a] tabular-nums shadow-[0_8px_24px_rgb(23_32_58/0.14)]">
          <caption className="sr-only">{s.rounds}</caption>
          <thead>
            <tr className="border-b-2 border-[#4678c8]/40">
              <th scope="col" className="w-9 text-xs font-bold text-[#53627c]">
                <span className="sr-only">{s.rounds}</span>
              </th>
              {seats.map((seat, p) => (
                <th key={p} scope="col" className="px-1 py-2 text-xs font-bold">
                  <PlayerBadge player={p} name={seat.name} className="mx-auto mb-1 h-7 w-7 text-sm" />
                  <span className="@container block">
                    {/* smaller letters rather than a name cut short */}
                    <span
                      className="block truncate"
                      style={{ fontSize: `clamp(8px, calc(100cqw / ${nameWidth(seat.name, 0.6)}), 12px)` }}
                    >
                      {seat.name}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {game.history.map((points, i) => (
              <tr key={i} className="border-b border-[#4678c8]/20">
                <th scope="row" className="text-xs font-bold text-[#53627c]">
                  {num(i + 1)}
                </th>
                {points.map((n, p) => (
                  <td
                    key={p}
                    className={`py-0.5 font-hand in-lang-indic:font-display text-xl ${n ? '' : 'text-[#b3261e]'}`}
                  >
                    {num(n)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-[#4678c8]/40">
              <th scope="row" className="text-lg">
                <span aria-hidden="true">=</span>
                <span className="sr-only">{s.total}</span>
              </th>
              {seats.map((_, p) => (
                <td
                  key={p}
                  className={`py-1.5 font-hand in-lang-indic:font-display text-2xl font-bold ${total(p).place === 1 ? 'bg-[#1f55b5]/12 text-[#1f55b5]' : ''}`}
                >
                  {num(total(p).total)}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onPlayAgain}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-extrabold text-paper transition active:scale-95"
          >
            <RotateCcw className="h-5 w-5" /> {s.playAgain}
          </button>
          <button
            onClick={onNewGame}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-4 font-extrabold transition active:scale-95"
          >
            <Home className="h-5 w-5" /> {s.newGame}
          </button>
        </div>
      </div>
    </div>
  );
}
