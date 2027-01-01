'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Shuffle } from 'lucide-react';
import { PAGE_IDS, type PageId } from '@/content/pageIds';
import { GAMES, gamePath } from '@/games/catalogue';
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

/** The bar at the bottom of the site on phones, as in an app. */
export function TabBar({ links }: { links: Record<string, string> }) {
  const { t } = useText();
  const router = useRouter();
  const home = usePathname() === '/';
  const surprise = () => router.push(gamePath(GAMES[Math.floor(Math.random() * GAMES.length)].slug));
  return (
    <nav className="sticky bottom-0 z-30 grid grid-cols-4 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden">
      <Link href="/" aria-current={home ? 'page' : undefined} className={TAB}>
        <LayoutGrid className="h-6 w-6" aria-hidden="true" />
        {t('games')}
      </Link>
      <button type="button" onClick={surprise} className={TAB}>
        <Shuffle className="h-6 w-6" aria-hidden="true" />
        {t('surprise')}
      </button>
      <SettingsMenu tab />
      <MoreMenu links={links} />
    </nav>
  );
}
