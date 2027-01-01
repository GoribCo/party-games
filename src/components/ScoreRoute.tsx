import type { Metadata } from 'next';
import { STRINGS, type Lang } from '@/i18n/strings';
import { pageMetadata } from '@/seo/metadata';
import { ScoreBoard } from './ScoreBoard';
import { SiteFooter, SiteHeader } from './SiteChrome';

/** Search engines would only ever find it empty. */
export const scoreMetadata = (lang: Lang): Metadata => ({
  ...pageMetadata({ lang, title: STRINGS[lang].score, description: STRINGS[lang].scoreAbout, path: '/score/' }),
  robots: { index: false },
});

export const ScoreRoute = () => (
  <div className="flex min-h-dvh flex-col">
    <SiteHeader />
    <main className="site-wrap flex-1 pt-6 pb-10 lg:pt-10">
      <ScoreBoard />
    </main>
    <SiteFooter />
  </div>
);
