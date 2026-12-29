'use client';

import { useRouter } from 'next/navigation';
import { GAMES } from '@/games/catalogue';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';

export function Hero() {
  const { t } = useText();
  const router = useRouter();
  const pick = () => router.push(`/${GAMES[Math.floor(Math.random() * GAMES.length)].slug}/`);

  return (
    <section className="relative isolate overflow-hidden bg-felt-table text-ivory">
      {/* on phones the picture sits under the text, on wide screens behind it */}
      <div className="hero-picture">
        <img
          src={`${BASE_PATH}/hero-1200.webp`}
          srcSet={`${BASE_PATH}/hero-1200.webp 1200w, ${BASE_PATH}/hero-2200.webp 2200w`}
          sizes="(min-width: 68rem) 100vw, 220vw"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[80%_60%] min-[68rem]:object-[88%_60%]"
        />
      </div>
      <div className="site-wrap flex flex-col pt-28 pb-[24.5rem] sm:pb-[32rem] min-[68rem]:min-h-[min(46rem,47vw)] min-[68rem]:justify-center min-[68rem]:pt-24 min-[68rem]:pb-16">
        <h1 className="max-w-[9em] text-[clamp(2.9rem,1.7rem+4.6vw,5.6rem)] leading-[1.04] font-medium tracking-[-0.04em] text-balance min-[68rem]:max-w-[min(40vw,35rem)] in-lang-longer:text-[clamp(2.5rem,1.5rem+3.4vw,4.5rem)] in-lang-indic:text-[clamp(2.5rem,1.5rem+3.4vw,4.5rem)] in-lang-indic:leading-[1.25] in-lang-indic:tracking-normal">
          {t('headline')}
        </h1>
        <p className="mt-5 max-w-[25em] text-lg text-ivory/80 sm:text-xl min-[68rem]:max-w-[min(40vw,29rem)]">{t('intro')}</p>
        <button
          type="button"
          onClick={pick}
          className="mt-8 min-h-12 self-start rounded-md bg-ivory px-6 text-lg font-semibold text-felt-table hover:bg-white"
        >
          {t('pick')}
        </button>
      </div>
    </section>
  );
}
