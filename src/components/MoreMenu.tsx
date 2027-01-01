'use client';

import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import {
  CircleHelp,
  FileText,
  Info,
  Mail,
  Menu,
  MessageCircleQuestionMark,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { PageId } from '@/content/pageIds';
import { playSound } from '@/games/shared/sound';
import { splitPath } from '@/i18n/paths';
import { useText } from '@/i18n/settings';
import { TAB } from './SettingsMenu';
import { LocalLink } from './LocalLink';
import { Sheet } from './Sheet';

/** The pages to read. */
const ICONS: Record<PageId, LucideIcon> = {
  help: CircleHelp,
  about: Info,
  faq: MessageCircleQuestionMark,
  contact: Mail,
  privacy: ShieldCheck,
  terms: FileText,
};

/** A tab of the bar on phones: opens the pages as a grid of icons, like the apps on a phone. */
export function MoreMenu({ links }: { links: Record<string, string> }) {
  const { t } = useText();
  const { path } = splitPath(usePathname());
  const pages = Object.entries(ICONS) as [PageId, LucideIcon][];
  const isOpen = (id: PageId) => path.startsWith(`/${id}`);
  const sheet = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playSound('open');
          sheet.current?.showModal();
        }}
        aria-haspopup="dialog"
        aria-current={pages.some(([id]) => isOpen(id)) || undefined}
        className={TAB}
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
        {t('more')}
      </button>
      <Sheet ref={sheet} title={t('more')} className="mx-auto mb-0 w-full max-w-[40rem] sheet lg:hidden">
        <nav aria-label={t('thisSite')} className="grid grid-cols-3 gap-x-2 gap-y-5 px-5 pt-2">
          {pages.map(([id, Icon], i) => (
            <LocalLink
              key={id}
              href={`/${id}/`}
              aria-current={isOpen(id) ? 'page' : undefined}
              style={{ animationDelay: `${60 + i * 40}ms` }}
              className="group flex min-w-0 animate-rise flex-col items-center gap-1.5 text-center text-[0.9375rem] leading-snug font-medium transition-transform active:scale-95 aria-[current]:font-bold motion-reduce:transition-none"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-tint text-accent group-aria-[current]:bg-ink group-aria-[current]:text-paper">
                <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="max-w-full wrap-break-word">{t(id)}</span>
            </LocalLink>
          ))}
        </nav>
        <p className="mt-5 flex items-center justify-center gap-x-4 text-dim">
          © {new Date().getFullYear()}
          {Object.entries(links).map(([name, href]) => (
            <a key={name} href={href} className="py-2.5 font-medium text-ink underline underline-offset-4">
              {name}
            </a>
          ))}
        </p>
      </Sheet>
    </>
  );
}
