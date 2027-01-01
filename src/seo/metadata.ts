import type { Metadata, Viewport } from 'next';
import { SITE, siteText } from '@/content';
import { MAIN_LANG, localPath } from '@/i18n/paths';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { BASE_PATH, SITE_ORIGIN } from '@/site';

const LANGS = Object.keys(LANGUAGES) as Lang[];

interface PageInfo {
  lang: Lang;
  title: string;
  description: string;
  /** From the root of the site and without a language, such as /help/ */
  path: string;
  /** In public/. Link previews need a jpg or png of 1200 by 630. */
  image?: string;
}

/** Title, description, addresses in all languages, and link preview of one page. */
export function pageMetadata({ lang, title, description, path, image = '/og.png' }: PageInfo): Metadata {
  const address = (l: Lang) => `${BASE_PATH}${localPath(l, path)}`;
  return {
    title,
    description,
    alternates: {
      canonical: address(lang),
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, address(l)])), 'x-default': address(MAIN_LANG) },
    },
    // a page's openGraph replaces the one of the layout, so everything is repeated here
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: lang,
      title,
      description,
      url: address(lang),
      images: [{ url: `${BASE_PATH}${image}`, width: 1200, height: 630, alt: title }],
    },
  };
}

/** What all pages of a language share; the home page needs nothing more. */
export function siteMetadata(lang: Lang): Metadata {
  const { title, description } = siteText(lang);
  return {
    ...pageMetadata({ lang, title: SITE.name, description, path: '/' }),
    metadataBase: new URL(SITE_ORIGIN),
    title: { default: title, template: `%s | ${SITE.name}` },
    applicationName: SITE.name,
    manifest: `${BASE_PATH}/manifest.json`,
    appleWebApp: { capable: true, title: SITE.name, statusBarStyle: 'default' },
    icons: { apple: `${BASE_PATH}/apple-touch-icon.png` },
    twitter: { card: 'summary_large_image' },
  };
}

// the color of the browser's own bars, the same as the page
export const siteViewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1626' },
  ],
};
