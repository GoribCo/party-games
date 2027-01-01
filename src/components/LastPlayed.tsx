import { findGame, gamePath } from '@/games/catalogue';
import { useLastPlayed } from '@/games/myGames';
import { useText } from '@/i18n/settings';
import { BASE_PATH } from '@/site';
import { LocalLink } from './LocalLink';

/** The games played last in this browser, the newest first. Nothing before the first game. */
export function LastPlayed() {
  const played = useLastPlayed();
  const { t, game: texts } = useText();
  if (played.length === 0) return null;
  return (
    <section aria-labelledby="last-played" className="mt-5">
      <h2 id="last-played" className="font-semibold">
        {t('lastPlayed')}
      </h2>
      {/* goes to the edge of a phone, so that it is clear there is more */}
      <ul className="-mx-(--site-edge) mt-2 flex snap-x scroll-px-(--site-edge) gap-3 overflow-x-auto px-(--site-edge) pb-2 scroll-area lg:mx-0 lg:scroll-px-0 lg:px-0">
        {played.map((slug) => (
          <li key={slug} className="w-24 shrink-0 animate-rise snap-start">
            <LocalLink href={gamePath(slug)} className="block transition-transform active:scale-[0.97]">
              <img
                src={`${BASE_PATH}/games/${slug}.webp`}
                alt=""
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_38%]"
              />
              <span className="mt-1 line-clamp-2 text-[0.9375rem] leading-tight in-lang-indic:leading-normal">
                {texts(findGame(slug)!).name}
              </span>
            </LocalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
