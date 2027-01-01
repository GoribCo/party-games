import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/seo/jsonLd';

export const dynamic = 'force-static';

/**
 * Everybody may read everything, AI answer engines too. Crawlers read this file only at the root of a domain: see
 * README → Search engines.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') };
}
