import { Home, RotateCcw, Trophy, Crown, Medal } from 'lucide-react';
import type { PlayerRanking } from '../logic/types';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { playerColor } from '../logic/constants';

interface GameResultsProps {
  rankings: PlayerRanking[];
  /** Played with cards instead of a die. */
  cards: boolean;
  onPlayAgain: () => void;
  onNewGame: () => void;
}

const MEDAL: Record<number, { icon: React.ReactNode; ring: string; chip: string }> = {
  1: {
    icon: <Crown className="h-6 w-6" />,
    ring: 'ring-accent',
    chip: 'bg-accent/15 text-accent',
  },
  2: {
    icon: <Medal className="h-6 w-6" />,
    ring: 'ring-slate-300',
    chip: 'bg-ink/10 text-dim',
  },
  3: {
    icon: <Medal className="h-6 w-6" />,
    ring: 'ring-amber-600',
    chip: 'bg-amber-600/20 text-warn',
  },
};

export function GameResults({ rankings, cards, onPlayAgain, onNewGame }: GameResultsProps) {
  const { s, num } = useGameTexts(TEXTS);
  const winner = rankings[0];
  const wColor = playerColor(winner.player.colorIndex);

  return (
    <div className="relative min-h-(--screen) overflow-hidden bg-paper px-4 py-8">

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-accent animate-bannerIn">
          <Trophy className="h-7 w-7" />
          <h1 className="font-display text-3xl font-bold text-ink">{s.over}</h1>
        </div>

        {/* Winner card */}
        <div
          className={`w-full rounded-3xl ${wColor.fill} p-5 text-center text-white shadow-pop ring-4 ${MEDAL[1].ring} animate-bannerIn`}
        >
          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-white/25 text-3xl font-extrabold no-select">
            {winner.player.name.charAt(0).toUpperCase()}
          </div>
          <div className="text-xs font-bold text-white/80">{s.winner}</div>
          <div className="font-display text-3xl font-bold">{winner.player.name}</div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/25 px-3 py-1 text-sm font-bold">
            <Crown className="h-4 w-4" /> {s.places[0]}
          </div>
        </div>

        {/* Full ranking */}
        <div className="flex w-full flex-col gap-2">
          <h2 className="px-1 text-xs font-extrabold text-ink/70">
            {s.ranking}
          </h2>
          {rankings.map((r) => {
            const color = playerColor(r.player.colorIndex);
            const medal = MEDAL[r.rank];
            return (
              <div
                key={r.player.id}
                className={`flex items-center gap-3 rounded-2xl border border-line bg-tint p-3 animate-slideInRight`}
                style={{ animationDelay: `${r.rank * 60}ms` }}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    medal ? `${color.bg} text-white` : 'bg-ink/10 text-ink/80'
                  } font-extrabold no-select`}
                >
                  {r.rank <= 3 ? medal?.icon : num(r.rank)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-extrabold text-ink">{r.player.name}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-ink/10">
                      <div
                        className={`h-full rounded-full ${color.fill}`}
                        style={{
                          width: `${r.totalSlots ? Math.round((r.filledSlots / r.totalSlots) * 100) : 0}%`,
                        }}
                      />
                    </div>
                    <span className="shrink-0 text-[10px] font-bold tabular-nums text-ink/70">
                      {num(r.filledSlots)}/{num(r.totalSlots)}
                    </span>
                  </div>
                </div>
                {medal && (
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${medal.chip}`}>
                    {s.places[r.rank - 1]}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats summary */}
        <div className="grid w-full grid-cols-2 gap-3">
          <StatCard
            label={cards ? s.cardsDrawn : s.rolls}
            value={num(rankings.reduce((sum, r) => sum + r.player.rollsTaken, 0))}
          />
          <StatCard
            label={s.coins}
            value={num(rankings.reduce((sum, r) => sum + r.player.coinsPlaced, 0))}
          />
        </div>

        {/* Actions */}
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <button
            onClick={onPlayAgain}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-base font-extrabold text-paper transition-all hover:scale-[1.02] active:scale-95"
          >
            <RotateCcw className="h-5 w-5" /> {s.playAgain}
          </button>
          <button
            onClick={onNewGame}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-ink/20 bg-ink/10 px-6 py-4 text-base font-extrabold text-ink transition-all hover:bg-ink/20 active:scale-95"
          >
            <Home className="h-5 w-5" /> {s.newGame}
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-tint p-3 text-center">
      <div className="text-2xl font-extrabold tabular-nums text-ink">{value}</div>
      <div className="text-[10px] font-bold text-ink/70">{label}</div>
    </div>
  );
}
