'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { CircleHelp, LayoutGrid, Shuffle } from 'lucide-react';
import { PAGE_IDS, type PageId } from '@/content/pageIds';
import { GAMES, gamePath } from '@/games/catalogue';
import { playSound } from '@/games/shared/sound';
import { useText } from '@/i18n/settings';
import { MoreMenu } from './MoreMenu';
import { SettingsMenu, TAB } from './SettingsMenu';

const navLink = 'py-2 font-medium underline-offset-4 hover:underline aria-[current]:underline';

/** A link to a page of contents/pages/, marked while it is open. */
export function PageLink({ id, className = '' }: { id: PageId; className?: string }) {
  const { t } = useText();
  const here = usePathname().startsWith(`/${id}`);
  return (
    <Link href={`/${id}/`} aria-current={here ? 'page' : undefined} className={`${navLink} ${className}`}>
      {t(id)}
    </Link>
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
  const { t } = useText();
  const router = useRouter();
  const path = usePathname();
  const surprise = () => {
    playSound('roll');
    router.push(gamePath(GAMES[Math.floor(Math.random() * GAMES.length)].slug));
  };
  return (
    <nav className="sticky bottom-[calc(0.6rem+env(safe-area-inset-bottom))] z-30 mx-auto mb-[calc(0.6rem+env(safe-area-inset-bottom))] flex w-[min(34rem,100%-1.5rem)] gap-0.5 rounded-[1.2rem] border-2 border-line bg-paper p-1 shadow-[0_0.5rem_1.6rem_rgb(23_32_58/0.28)] no-select lg:hidden">
      <Link href="/" aria-current={path === '/' ? 'page' : undefined} className={TAB}>
        <LayoutGrid className="h-6 w-6" aria-hidden="true" />
        {t('games')}
      </Link>
      <Link href="/help/" aria-current={path.startsWith('/help') ? 'page' : undefined} className={TAB}>
        <CircleHelp className="h-6 w-6" aria-hidden="true" />
        {t('help')}
      </Link>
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
