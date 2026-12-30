import { Crown, Home, RotateCcw } from 'lucide-react';
import { useGameTexts } from '../../shared/texts';
import { PLAYER_COLORS } from '../logic/colors';
import type { Result } from '../logic/engine';
import { TEXTS } from '../texts';

interface RankingProps {
  results: Result[];
  names: string[];
  /** Whether innocent people could be slapped. */
  trick: boolean;
  onAgain: () => void;
  onHome: () => void;
}

export function Ranking({ results, names, trick, onAgain, onHome }: RankingProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const tie = results.filter((r) => r.place === 1).length > 1;
  return (
    <div className="mx-auto flex min-h-(--screen) max-w-xl flex-col justify-center gap-5 px-4 py-6">
      <h1 className="text-center font-display text-3xl font-bold" aria-live="polite">
        {tie ? s.tie : s.haveWinner}
      </h1>
      <ol className="flex flex-col gap-2">
        {results.map(({ player, stats, place }) => (
          <li
            key={player}
            className={`flex items-center gap-3 rounded-2xl border p-3 ${place === 1 ? 'border-accent bg-accent/12' : 'border-line bg-tint'}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-extrabold text-white" style={{ background: PLAYER_COLORS[player] }}>
              {place === 1 ? <Crown className="h-5 w-5" aria-label={s.winner} /> : num(place)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-lg leading-tight font-extrabold">{names[player]}</span>
              <span className="block text-sm font-semibold text-dim">
                {fill(trick ? s.resultLine : `{hits}/{spits} ${s.spits}`, { hits: stats.hits, spits: stats.spits, oops: stats.oops })}
              </span>
            </span>
            <span className="font-display text-3xl font-bold tabular-nums">{num(stats.score)}</span>
          </li>
        ))}
      </ol>
      <ResultButtons onAgain={onAgain} onHome={onHome} />
    </div>
  );
}

export function ResultButtons({ onAgain, onHome }: { onAgain: () => void; onHome: () => void }) {
  const { s } = useGameTexts(TEXTS);
  return (
    <div className="flex w-full gap-3 *:flex *:min-w-0 *:flex-1 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-3 *:py-4 *:font-extrabold *:transition-transform *:active:scale-95 sideways:*:py-2.5">
      <button onClick={onAgain} className="bg-ink text-paper">
        <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.playAgain}
      </button>
      <button onClick={onHome} className="border border-ink/25">
        <Home className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.newGame}
      </button>
    </div>
  );
}
