import { Home, RotateCcw, Trophy } from 'lucide-react';
import type { GameState } from '../logic/types';
import { BigNumber } from '@/games/shared/ui/BigNumber';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { playerColor } from '../logic/constants';

interface GameResultsProps {
  state: GameState;
  onPlayAgain: () => void;
  onNewGame: () => void;
}

export function GameResults({ state, onPlayAgain, onNewGame }: GameResultsProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const { players, targetScore } = state;
  // the game ends on the winner's flick, so the winner is still the active player
  const winner = players[state.active];
  const wColor = playerColor(winner.colorIndex);

  return (
    <div className="relative min-h-(--screen) overflow-hidden bg-paper px-4 py-8">
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-accent animate-bannerIn">
          <Trophy className="h-7 w-7" />
          <h1 className="font-display text-3xl font-bold text-ink">{s.haveWinner}</h1>
        </div>

        <div
          aria-live="polite"
          className={`w-full rounded-3xl ${wColor.fill} p-5 text-center text-white shadow-pop ring-4 ring-accent animate-bannerIn`}
        >
          <div className="text-xs font-bold text-white/80">{s.winner}</div>
          <div className="font-display text-3xl font-bold">{winner.name}</div>
          <div className="mt-2 inline-block rounded-full bg-white/25 px-4 py-1 font-bold">
            <BigNumber
              text={s.wonIn.replace('{hits}', num(targetScore))}
              value={num(winner.flicks)}
              className="font-hand text-3xl leading-none"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-2">
          {players.map((p, i) => {
            const color = playerColor(p.colorIndex);
            return (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-2xl border border-line bg-tint p-3 animate-slideInRight"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className={`h-4 w-4 shrink-0 rounded-full ${color.bg}`} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-extrabold text-ink">{p.name}</div>
                  <div
                    className="mt-1 flex flex-wrap gap-1"
                    role="img"
                    aria-label={fill(s.hits, { n: p.hits, total: targetScore })}
                  >
                    {Array.from({ length: targetScore }, (_, j) => (
                      <span
                        key={j}
                        className="h-3 w-3 rounded-full border-2"
                        style={{ borderColor: color.solid, background: j < p.hits ? color.solid : 'transparent' }}
                      />
                    ))}
                  </div>
                </div>
                <span className="shrink-0 text-right text-xs font-bold text-ink/70">
                  <BigNumber
                    text={s.flicks}
                    value={num(p.flicks)}
                    className="font-hand text-2xl text-ink tabular-nums"
                  />
                </span>
              </div>
            );
          })}
        </div>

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
