import type { MetadataRoute } from 'next';
import { GAMES } from '@/games/catalogue';
import { BASE_PATH, SITE_ORIGIN } from '@/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const root = `${SITE_ORIGIN}${BASE_PATH}/`;
  return [{ url: root }, ...GAMES.map((game) => ({ url: `${root}${game.slug}/` }))];
}
