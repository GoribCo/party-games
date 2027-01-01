import { SITE, getPage, plainText, sections } from '@/content';
import type { PageId } from '@/content/pageIds';
import { GAMES, fewestPlayers, gamePath } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';
import { LANGUAGES } from '@/i18n/strings';
import { BASE_PATH, SITE_ORIGIN } from '@/site';

/** The full address of a path such as /help/ */
export const absoluteUrl = (path: string) => `${SITE_ORIGIN}${BASE_PATH}${path}`;

const context = { '@context': 'https://schema.org' };
const languages = Object.keys(LANGUAGES);
const MAKER_URL = SITE.links.GoribCo;
const maker = { '@type': 'Organization', '@id': `${MAKER_URL}#organization`, name: 'GoribCo', url: MAKER_URL };
const website = { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE.name, url: absoluteUrl('/') };

const breadcrumbs = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
  ],
});

/** The homepage: who makes the site, and the list of its games. */
export const homeData = () => ({
  ...context,
  '@graph': [
    { ...maker, logo: absoluteUrl('/icon-512.png'), sameAs: [SITE.links.GitHub] },
    { ...website, description: SITE.description, inLanguage: languages, publisher: { '@id': maker['@id'] } },
    {
      '@type': 'ItemList',
      name: 'Games',
      numberOfItems: GAMES.length,
      itemListElement: GAMES.map(({ slug, name }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        url: absoluteUrl(gamePath(slug)),
      })),
    },
  ],
});

export function gameData(game: GameInfo) {
  const path = gamePath(game.slug);
  const fewest = fewestPlayers(game);
  return {
    ...context,
    '@graph': [
      {
        '@type': ['VideoGame', 'WebApplication'],
        name: game.name,
        alternateName: game.bangla,
        description: game.text.en.about,
        url: absoluteUrl(path),
        image: absoluteUrl(`/games/${game.slug}.jpg`),
        inLanguage: Object.keys(game.text),
        numberOfPlayers: { '@type': 'QuantitativeValue', minValue: fewest, maxValue: game.players.max },
        playMode: [
          ...(fewest === 1 ? ['https://schema.org/SinglePlayer'] : []),
          ...(game.players.max > 1 ? ['https://schema.org/MultiPlayer'] : []),
        ],
        typicalAgeRange: `${game.age}-`,
        applicationCategory: 'GameApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Needs JavaScript',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        isPartOf: website,
        publisher: maker,
      },
      breadcrumbs(game.name, path),
    ],
  };
}

const PAGE_TYPES: Partial<Record<PageId, string>> = { about: 'AboutPage', contact: 'ContactPage', faq: 'FAQPage' };

export function contentPageData(id: PageId) {
  const { updated, text } = getPage(id);
  const { title, description, body } = text.en;
  const path = `/${id}/`;
  return {
    ...context,
    '@graph': [
      {
        '@type': PAGE_TYPES[id] ?? 'WebPage',
        name: title,
        description,
        url: absoluteUrl(path),
        dateModified: updated,
        inLanguage: languages,
        isPartOf: website,
        publisher: maker,
        ...(id === 'faq' && {
          mainEntity: sections(body).map(({ heading, text: answer }) => ({
            '@type': 'Question',
            name: heading,
            acceptedAnswer: { '@type': 'Answer', text: plainText(answer) },
          })),
        }),
      },
      breadcrumbs(title, path),
    ],
  };
}
