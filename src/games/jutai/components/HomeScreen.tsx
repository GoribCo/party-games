import { useText } from '@/i18n/settings';
import { BigNumber } from '../../shared/BigNumber';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { jutai } from '../info';
import { Sandal } from './Character';

interface HomeScreenProps {
  best: number;
  onPlay: () => void;
}

export function HomeScreen({ best, onPlay }: HomeScreenProps) {
  const { game } = useText();
  const { s, lang, num } = useGameTexts(TEXTS);
  return (
    <div className="flex h-full flex-col items-center justify-between bg-linear-to-b from-amber-400 via-amber-300 to-amber-100 px-6 py-10 text-center text-amber-950">
      <div className="mt-6">
        <svg viewBox="-30 -60 60 120" className="mx-auto h-40 rotate-[25deg] drop-shadow-lg" aria-hidden="true">
          <Sandal />
        </svg>
        <h1 className="mt-4 font-display text-6xl font-bold tracking-tight">{game(jutai).name}</h1>
        {lang !== 'bn' && <p className="font-display text-3xl text-red-700">{jutai.bangla}</p>}
        <p className="mx-auto mt-5 max-w-xs text-lg font-semibold">
          {s.intro}
        </p>
      </div>

      <div className="w-full max-w-xs">
        <div className="mb-5 rounded-2xl bg-white/60 py-3 text-lg font-bold">
          <BigNumber text={s.bestIs} value={num(best)} className="text-red-700" />
        </div>
        <button
          onClick={onPlay}
          className="w-full rounded-3xl bg-red-600 py-5 font-display text-3xl font-bold text-white shadow-pop active:scale-95"
        >
          {s.play}
        </button>
        <p className="mt-4 text-sm font-semibold opacity-70">{s.how}</p>
      </div>
    </div>
  );
}
