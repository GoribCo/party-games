'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { FileText, Info, Mail, Menu, MessageCircleQuestionMark, ShieldCheck, X, type LucideIcon } from 'lucide-react';
import type { PageId } from '@/content/pageIds';
import { playSound } from '@/games/shared/sound';
import { useText } from '@/i18n/settings';
import { TAB } from './SettingsMenu';

/** The pages without a tab of their own. */
const ICONS: Record<Exclude<PageId, 'help'>, LucideIcon> = {
  about: Info,
  faq: MessageCircleQuestionMark,
  contact: Mail,
  privacy: ShieldCheck,
  terms: FileText,
};

/** How far a finger pulls the sheet down to close it. */
const PULL = 60;

/** A tab of the bar on phones: opens the pages as a grid of icons, like the apps on a phone. */
export function MoreMenu({ links }: { links: Record<string, string> }) {
  const { t } = useText();
  const path = usePathname();
  const pages = Object.entries(ICONS) as [PageId, LucideIcon][];
  const isOpen = (id: PageId) => path.startsWith(`/${id}`);
  const sheet = useRef<HTMLDialogElement>(null);
  const pulledFrom = useRef<number | null>(null);
  const close = () => sheet.current?.close();

  const pull = (e: React.PointerEvent) => {
    if (pulledFrom.current === null) return;
    sheet.current!.style.translate = `0 ${Math.max(0, e.clientY - pulledFrom.current)}px`;
  };
  const release = (e: React.PointerEvent) => {
    if (pulledFrom.current === null) return;
    const way = e.clientY - pulledFrom.current;
    pulledFrom.current = null;
    sheet.current!.style.translate = '';
    if (e.type === 'pointerup' && way > PULL) close();
  };
  /** A tap beside the sheet or on a link closes it. */
  const onClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const { top, left, right } = e.currentTarget.getBoundingClientRect();
    const beside = e.target === e.currentTarget && (e.clientY < top || e.clientX < left || e.clientX > right);
    if (beside || (e.target as Element).closest('a')) close();
  };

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
      <dialog
        ref={sheet}
        aria-labelledby="more-title"
        onClick={onClick}
        className="mx-auto mb-0 w-full max-w-[40rem] bg-paper text-ink sheet backdrop:bg-black/45 lg:hidden"
      >
        <div
          onPointerDown={(e) => {
            if ((e.target as Element).closest('button')) return;
            pulledFrom.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={pull}
          onPointerUp={release}
          onPointerCancel={release}
          className="sticky top-0 flex touch-none items-center justify-between bg-paper px-5 pt-6 pb-3 no-select"
        >
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 h-1 w-11 -translate-x-1/2 rounded-full bg-line"
          />
          <h2 id="more-title" className="text-2xl font-semibold">
            {t('more')}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={t('close')}
            className="-mr-2 grid h-11 w-11 place-items-center rounded-lg hover:bg-tint"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t('thisSite')} className="grid grid-cols-3 gap-x-2 gap-y-5 px-5 pt-2">
          {pages.map(([id, Icon], i) => (
            <Link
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
            </Link>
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
      </dialog>
    </>
  );
}
