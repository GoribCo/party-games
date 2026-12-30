import { useState } from 'react';
import { useText } from '@/i18n/settings';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { jutai } from '../info';
import { accuracy, verdict, type Stats } from '../logic/engine';
import { shareResult } from '../logic/shareCard';
import { Confetti } from '../../shared/Confetti';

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
    <div className="flex h-full flex-col items-center justify-between bg-linear-to-b from-amber-400 to-amber-100 px-6 py-8 text-center text-amber-950">
      {(isNew || accuracy(stats) >= 70) && <Confetti />}
      <div className="mt-4">
        <p className="font-display text-xl font-semibold opacity-70">{s.roundOver}</p>
        <h2 className="font-display text-5xl font-bold text-red-700">{v.title}</h2>
        <p className="mt-2 text-lg font-semibold">{v.message}</p>
      </div>

      <div className="w-full max-w-xs rounded-3xl bg-white/70 p-5 shadow-pop">
        <div className="font-display text-7xl font-bold">{num(stats.score)}</div>
        <div className="text-sm font-bold opacity-70">
          {isNew ? `🏆 ${s.newBest}` : fill(s.bestIs, { n: best })}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-sm font-semibold">
          <Cell label={s.hits} value={num(stats.hits)} />
          <Cell label={s.spits} value={num(stats.spits)} />
          <Cell label={s.accuracy} value={`${num(accuracy(stats))}%`} />
        </div>
        {stats.bestReaction !== null && (
          <div className="mt-3 text-sm font-semibold opacity-70">{fill(s.fastest, { n: Math.round(stats.bestReaction) })}</div>
        )}
      </div>

      <div className="w-full max-w-xs space-y-3">
        <button onClick={share} className="w-full rounded-2xl bg-amber-950 py-4 font-display text-2xl font-bold text-amber-50 active:scale-95">
          {s.share}
        </button>
        <button onClick={onAgain} className="w-full rounded-2xl bg-red-600 py-4 font-display text-2xl font-bold text-white shadow-pop active:scale-95">
          {s.playAgain}
        </button>
        <button onClick={onHome} className="w-full py-2 font-semibold underline">
          {s.home}
        </button>
        <p className="h-5 text-sm font-semibold" aria-live="polite">{note && s[note]}</p>
      </div>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-xs opacity-70">{label}</div>
    </div>
  );
}
