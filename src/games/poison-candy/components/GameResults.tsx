import { Crown, Skull } from 'lucide-react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { useGameTexts } from '@/games/shared/texts';
import { playersLeft, poisonersOf, poisonTakenBy, ranking, type Game, type Player } from '../logic/engine';
import { TEXTS } from '../texts';

interface GameResultsProps {
  game: Game;
  names: string[];
  onAgain: () => void;
  onHome: () => void;
}

/** Who is left, and whose poison put each of the others out. */
export function GameResults({ game, names, onAgain, onHome }: GameResultsProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const winners = playersLeft(game);

  const story = (player: Player) => {
    const poison = poisonTakenBy(game, player);
    if (poison === null) return s.stillIn;
    const by = poisonersOf(game, poison);
    if (by.length === 0) return s.foundPoison;
    return by.includes(player) ? s.ownPoison : fill(s.poisonOf, { name: by.map((p) => names[p]).join(' & ') });
  };

  return (
    <div className="bg-paper text-ink">
      <div className="mx-auto flex min-h-(--screen) max-w-xl flex-col justify-center gap-5 px-4 py-6">
        <h1 className="text-center font-display text-3xl leading-tight font-bold wrap-break-word" aria-live="polite">
          {fill(winners.length > 1 ? s.winTogether : s.wins, { name: winners.map((p) => names[p]).join(' & ') })}
        </h1>
        <ol className="flex flex-col gap-2">
          {ranking(game).map((player) => {
            const won = winners.includes(player);
            return (
              <li
                key={player}
                className={`flex items-center gap-3 rounded-2xl border p-3 ${won ? 'border-accent bg-accent/12' : 'border-line bg-tint'}`}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white"
                  style={{ background: PLAYER_COLORS[player] }}
                >
                  {won ? (
                    <Crown className="h-5 w-5" aria-label={s.winner} />
                  ) : (
                    <Skull className="h-5 w-5" aria-label={s.out} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg leading-tight font-extrabold">{names[player]}</span>
                  <span className="block text-sm font-semibold text-dim">{story(player)}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <ResultButtons onAgain={onAgain} onHome={onHome} />
      </div>
    </div>
  );
}
