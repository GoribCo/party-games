import { useState } from 'react';
import { Home, RotateCcw, Share2, Trophy } from 'lucide-react';
import type { Game, Seat } from '../logic/types';
import { useText } from '@/i18n/settings';
import { BigNumber } from '@/games/shared/ui/BigNumber';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { biskutBox } from '../info';
import { playerStyle } from '../logic/constants';
import { winners } from '../logic/engine';
import { ranking, shareResult } from '../logic/share';
import { CookieIcon } from './Cookie';
import { MarkBadge } from './Mark';

interface GameResultsProps {
  game: Game;
  seats: Seat[];
  onPlayAgain: () => void;
  onNewGame: () => void;
}

export function GameResults({ game, seats, onPlayAgain, onNewGame }: GameResultsProps) {
  const { game: info } = useText();
  const { s, lang, num, fill } = useGameTexts(TEXTS);
  const [shared, setShared] = useState<keyof typeof s.share>('idle');
  const list = (names: string[]) => new Intl.ListFormat(lang).format(names);
  const won = winners(game);
  const draw = won.length > 1;
  const best = Math.max(...game.bestTurn);
  const bestPlayers = seats.filter((_, i) => game.bestTurn[i] === best).map((seat) => seat.name);
  const most = ranking(game)[0].cookies;
  const each = draw ? s.cookiesEach : s.cookies;

  const share = async () => {
    const title = info(biskutBox).name;
    const names = list(won.map((p) => seats[p].name));
    const scores = ranking(game).map(({ player, cookies }) => `${seats[player].name} ${num(cookies)}`);
    const result = await shareResult(
      title,
      `🍪 ${fill(draw ? s.shareTie : s.shareWon, { names, game: title })}\n${scores.join(', ')}`
    );
    setShared(result === 'cancelled' ? 'idle' : result);
  };

  return (
    <div className="relative min-h-(--screen) overflow-hidden bg-paper px-4 py-8">
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-accent animate-bannerIn">
          <Trophy className="h-7 w-7" />
          <h1 className="font-display text-3xl font-bold text-ink">{draw ? s.shared : s.haveWinner}</h1>
        </div>

        <div
          aria-live="polite"
          className={`w-full rounded-3xl bg-linear-to-br ${
            draw ? 'from-slate-600 to-slate-800' : playerStyle(won[0]).gradient
          } p-5 text-center text-white shadow-pop ring-4 ring-accent animate-bannerIn`}
        >
          <div className="text-xs font-bold text-white/80">{draw ? s.tie : s.winner}</div>
          <div className="break-words font-display text-3xl font-bold">{list(won.map((p) => seats[p].name))}</div>
          <div className="mt-2 inline-block rounded-full bg-black/20 px-4 py-1 font-bold">
            <BigNumber
              text={most === 1 ? each.one : each.many}
              value={num(most)}
              className="font-hand text-3xl leading-none"
            />
          </div>
        </div>

        <ol className="flex w-full flex-col gap-2">
          {ranking(game).map(({ player, cookies, place }, i) => (
            <li
              key={player}
              className="flex items-center gap-3 rounded-2xl border border-line bg-tint p-3 animate-slideInRight"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="w-4 text-center font-display text-lg font-bold text-accent">{num(place)}</span>
              <MarkBadge player={player} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-extrabold" style={{ color: playerStyle(player).name }}>
                  {seats[player].name}
                </div>
                <div className="mt-1 flex flex-wrap pl-1.5" aria-hidden="true">
                  {Array.from({ length: cookies }, (_, j) => (
                    <CookieIcon key={j} className="-ml-1.5 h-5 w-5" />
                  ))}
                </div>
              </div>
              <span className="shrink-0 text-right text-xs font-bold text-ink/70">
                <BigNumber
                  text={cookies === 1 ? s.cookies.one : s.cookies.many}
                  value={num(cookies)}
                  className="font-hand text-2xl text-ink tabular-nums"
                />
              </span>
            </li>
          ))}
        </ol>

        <p className="text-center text-sm font-semibold text-ink/80">
          {fill(best === 1 ? s.biggest.one : s.biggest.many, { n: best, names: list(bestPlayers) })}
        </p>

        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <button
            onClick={onPlayAgain}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-base font-extrabold text-paper transition-all hover:scale-[1.02] active:scale-95"
          >
            <RotateCcw className="h-5 w-5" /> {s.rematch}
          </button>
          <button
            onClick={share}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-ink/20 bg-ink/10 px-6 py-4 text-base font-extrabold text-ink transition-all hover:bg-ink/20 active:scale-95"
          >
            <Share2 className="h-5 w-5" /> <span aria-live="polite">{s.share[shared]}</span>
          </button>
          <button
            onClick={onNewGame}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-ink/20 bg-ink/10 px-6 py-4 text-base font-extrabold text-ink transition-all hover:bg-ink/20 active:scale-95"
          >
            <Home className="h-5 w-5" /> {s.home}
          </button>
        </div>
      </div>
    </div>
  );
}
