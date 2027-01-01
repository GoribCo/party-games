import type { MetadataRoute } from 'next';
import { getPage } from '@/content';
import { PAGE_IDS } from '@/content/pageIds';
import { GAMES, gamePath } from '@/games/catalogue';
import { localPath } from '@/i18n/paths';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { absoluteUrl } from '@/seo/jsonLd';

export const dynamic = 'force-static';

const LANGS = Object.keys(LANGUAGES) as Lang[];

/** One page in every language; each entry names all of them, as search engines want it. */
function inAllLanguages(path: string, more: Partial<MetadataRoute.Sitemap[number]> = {}): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((lang) => [lang, absoluteUrl(localPath(lang, path))]));
  return LANGS.map((lang) => ({ url: languages[lang], alternates: { languages }, ...more }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...inAllLanguages('/'),
    ...GAMES.flatMap(({ slug }) => inAllLanguages(gamePath(slug), { images: [absoluteUrl(`/games/${slug}.jpg`)] })),
    ...PAGE_IDS.flatMap((id) => inAllLanguages(`/${id}/`, { lastModified: getPage(id).updated })),
  ];
}
