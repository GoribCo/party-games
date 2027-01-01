'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Shuffle, Trophy } from 'lucide-react';
import { PAGE_IDS, type PageId } from '@/content/pageIds';
import { GAMES, gamePath } from '@/games/catalogue';
import { playSound } from '@/games/shared/sound';
import { localPath, splitPath } from '@/i18n/paths';
import { useText } from '@/i18n/settings';
import { MoreMenu } from './MoreMenu';
import { SettingsMenu, TAB } from './SettingsMenu';
import { LocalLink } from './LocalLink';

const navLink = 'py-2 font-medium underline-offset-4 hover:underline aria-[current]:underline';

/** A link to the score or a page of contents/pages/, marked while it is open. */
export function PageLink({ id, className = '' }: { id: PageId | 'score'; className?: string }) {
  const { t } = useText();
  const here = splitPath(usePathname()).path.startsWith(`/${id}`);
  return (
    <LocalLink href={`/${id}/`} aria-current={here ? 'page' : undefined} className={`${navLink} ${className}`}>
      {t(id)}
    </LocalLink>
  );
}

/** All pages, and the links of contents/site.md. */
export function FooterNav({ links }: { links: Record<string, string> }) {
  const { t } = useText();
  return (
    <nav aria-label={t('thisSite')} className="flex flex-wrap gap-x-7">
      {PAGE_IDS.map((id) => (
        <PageLink key={id} id={id} />
      ))}
      {Object.entries(links).map(([name, href]) => (
        <a key={name} href={href} className={navLink}>
          {name}
        </a>
      ))}
    </nav>
  );
}

/** The bar that floats at the bottom of the site on phones, as in an app. */
export function TabBar({ links }: { links: Record<string, string> }) {
  const { t, lang } = useText();
  const router = useRouter();
  const { path } = splitPath(usePathname());
  const surprise = () => {
    playSound('roll');
    router.push(localPath(lang, gamePath(GAMES[Math.floor(Math.random() * GAMES.length)].slug)));
  };
  return (
    <nav className="sticky bottom-[calc(0.6rem+env(safe-area-inset-bottom))] z-30 mx-auto mb-[calc(0.6rem+env(safe-area-inset-bottom))] flex w-[min(34rem,100%-1.5rem)] gap-0.5 rounded-[1.2rem] border-2 border-line bg-paper p-1 shadow-[0_0.5rem_1.6rem_rgb(23_32_58/0.28)] no-select lg:hidden">
      <LocalLink href="/" aria-current={path === '/' ? 'page' : undefined} className={TAB}>
        <LayoutGrid className="h-6 w-6" aria-hidden="true" />
        {t('games')}
      </LocalLink>
      <LocalLink href="/score/" aria-current={path.startsWith('/score') ? 'page' : undefined} className={TAB}>
        <Trophy className="h-6 w-6" aria-hidden="true" />
        {t('score')}
      </LocalLink>
      <button
        type="button"
        onClick={surprise}
        className={`${TAB} bg-accent px-2! font-bold! text-paper! *:transition-transform *:duration-300 active:*:rotate-180 motion-reduce:*:transition-none`}
      >
        <Shuffle className="h-6 w-6" aria-hidden="true" />
        {t('surprise')}
      </button>
      <SettingsMenu tab />
      <MoreMenu links={links} />
    </nav>
  );
}
