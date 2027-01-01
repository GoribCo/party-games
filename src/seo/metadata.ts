import type { Metadata } from 'next';
import { SITE } from '@/content';
import { BASE_PATH } from '@/site';

interface PageInfo {
  title: string;
  description: string;
  /** From the root of the site, such as /help/ */
  path: string;
  /** In public/. Link previews need a jpg or png of 1200 by 630. */
  image?: string;
}

/** Title, description, canonical address and link preview of one page. */
export const pageMetadata = ({ title, description, path, image = '/og.png' }: PageInfo): Metadata => ({
  title,
  description,
  alternates: { canonical: `${BASE_PATH}${path}` },
  // a page's openGraph replaces the one of the layout, so everything is repeated here
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title,
    description,
    url: `${BASE_PATH}${path}`,
    images: [{ url: `${BASE_PATH}${image}`, width: 1200, height: 630, alt: title }],
  },
});
