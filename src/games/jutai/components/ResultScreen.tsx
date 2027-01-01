import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { jutai } from '../info';
import { accuracy, verdict, type Stats } from '../logic/engine';
import { shareResult } from '../logic/shareCard';
import { Confetti } from '@/games/shared/results/Confetti';
import { ResultButtons } from '@/games/shared/results/ResultButtons';

interface ResultScreenProps {
  stats: Stats;
  best: number;
  isNew: boolean;
  onAgain: () => void;
  onHome: () => void;
}

export function ResultScreen({ stats, best, isNew, onAgain, onHome }: ResultScreenProps) {
  const { game } = useText();
  const { s, lang, fill, num } = useGameTexts(TEXTS);
  const v = s.verdicts[verdict(stats)];
  const [note, setNote] = useState<'saved' | 'sharedOk' | 'noCard' | null>(null);

  const share = async () => {
    try {
      const r = await shareResult({
        name: game(jutai).name,
        bangla: lang === 'bn' ? undefined : jutai.bangla,
        edition: s.edition,
        score: num(stats.score),
        scoreLabel: s.score,
        line: fill(s.cardLine, { hits: stats.hits, spits: stats.spits, accuracy: accuracy(stats) }),
        title: v.title,
        message: v.message,
        share: `${fill(s.shareText, { hits: stats.hits, spits: stats.spits, score: stats.score, game: game(jutai).name, title: v.title })} 🩴`,
      });
      setNote(r === 'downloaded' ? 'saved' : r === 'shared' ? 'sharedOk' : null);
    } catch {
      setNote('noCard');
    }
  };

  return (
    <div className="mx-auto flex min-h-(--screen) max-w-md flex-col justify-center gap-5 px-5 py-6 text-center sideways:grid sideways:max-w-3xl sideways:grid-cols-2 sideways:place-content-center sideways:items-center sideways:py-3">
      {(isNew || accuracy(stats) >= 70) && <Confetti />}
      <div className="sideways:col-start-1">
        <h1 className="font-display text-4xl leading-tight font-bold sm:text-5xl">{v.title}</h1>
        <p className="mt-1 text-lg font-semibold text-dim">{v.message}</p>
      </div>

      <div className="rounded-3xl bg-tint p-5 sideways:col-start-2 sideways:row-span-2 sideways:row-start-1 sideways:py-3">
        <div className="font-display text-7xl leading-none font-bold tabular-nums">{num(stats.score)}</div>
        <div className="mt-1 font-bold text-accent">{isNew ? s.newBest : fill(s.bestIs, { n: best })}</div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <Cell label={s.hits} value={num(stats.hits)} />
          <Cell label={s.spits} value={num(stats.spits)} />
          <Cell label={s.accuracy} value={`${num(accuracy(stats))}%`} />
        </div>
        {stats.bestReaction !== null && (
          <p className="mt-3 text-sm font-semibold text-dim">
            {fill(s.fastest, { n: Math.round(stats.bestReaction) })}
          </p>
        )}
      </div>

      <div className="space-y-3 sideways:col-start-1">
        <ResultButtons onAgain={onAgain} onHome={onHome} />
        <button
          onClick={share}
          className="flex w-full items-center justify-center gap-2 py-2 font-bold text-accent underline underline-offset-4"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" /> {s.share}
        </button>
        <p className="min-h-5 text-sm font-semibold sideways:min-h-0" aria-live="polite">
          {note && s[note]}
        </p>
      </div>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold tabular-nums">{value}</div>
      <div className="text-sm font-semibold text-dim">{label}</div>
    </div>
  );
}
