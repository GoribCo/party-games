import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { GAMES, findGame, gameName, gamePath } from '@/games/catalogue';
import { STRINGS, type Lang } from '@/i18n/strings';
import { gameData } from '@/seo/jsonLd';
import { pageMetadata } from '@/seo/metadata';
import { GamePage } from './GamePage';
import { JsonLd } from './JsonLd';

export const gameParams = () => GAMES.map(({ slug }) => ({ slug }));

export function gameMetadata(slug: string, lang: Lang): Metadata {
  const game = findGame(slug);
  if (!game) return {};
  const { about } = game.text[lang] ?? game.text.en;
  return pageMetadata({
    lang,
    title: gameName(game, lang),
    description: `${about} ${STRINGS[lang].freeInBrowser}`,
    path: gamePath(game.slug),
    image: `/games/${game.slug}.jpg`,
  });
}

// Double taps and pinches are moves in a game, so they must not zoom the page.
export const gameViewport: Viewport = {
  themeColor: '#17203a',
  viewportFit: 'cover',
  maximumScale: 1,
  userScalable: false,
};

export function GameRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const game = findGame(slug);
  if (!game) notFound();
  return (
    <>
      <JsonLd data={gameData(game, lang)} />
      <GamePage slug={game.slug} />
    </>
  );
}
