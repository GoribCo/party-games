'use client';

import { useRouter } from 'next/navigation';
import { GAMES } from '@/games/catalogue';
import { useText } from '@/i18n/settings';

export function Hero() {
  const { t } = useText();
  const router = useRouter();
  const pick = () => router.push(`/${GAMES[Math.floor(Math.random() * GAMES.length)].slug}/`);

  return (
    <section className="hero">
      <div className="site-wrap flex flex-col pt-24 sm:pt-28 lg:pt-32">
        <h1 className="max-w-[9em] text-[clamp(2.9rem,1.7rem+4.2vw,5.6rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance in-lang-longer:text-[clamp(2.4rem,1.5rem+3vw,4.5rem)] in-lang-indic:text-[clamp(2.4rem,1.5rem+3vw,4.5rem)] in-lang-indic:leading-[1.25] in-lang-indic:tracking-normal">
          {t('headline')}
        </h1>
        <p className="mt-4 max-w-[27em] text-lg text-ink/85 sm:text-xl">{t('intro')}</p>
        <button
          type="button"
          onClick={pick}
          className="mt-6 min-h-12 self-start rounded-full bg-ink px-7 text-lg font-semibold text-paper hover:opacity-90"
        >
          {t('pick')}
        </button>
      </div>
    </section>
  );
}
