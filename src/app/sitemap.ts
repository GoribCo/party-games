import type { MetadataRoute } from 'next';
import { getPage } from '@/content';
import { PAGE_IDS } from '@/content/pageIds';
import { GAMES, gamePath } from '@/games/catalogue';
import { absoluteUrl } from '@/seo/jsonLd';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/') },
    ...GAMES.map(({ slug }) => ({ url: absoluteUrl(gamePath(slug)), images: [absoluteUrl(`/games/${slug}.jpg`)] })),
    ...PAGE_IDS.map((id) => ({ url: absoluteUrl(`/${id}/`), lastModified: getPage(id).updated })),
  ];
}
