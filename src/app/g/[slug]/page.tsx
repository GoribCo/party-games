import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { GamePage } from '@/components/GamePage';
import { JsonLd } from '@/components/JsonLd';
import { GAMES, findGame, gamePath } from '@/games/catalogue';
import { gameData } from '@/seo/jsonLd';
import { pageMetadata } from '@/seo/metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = findGame((await params).slug);
  if (!game) return {};
  return pageMetadata({
    title: game.name,
    description: `${game.text.en.about} Free, in the browser.`,
    path: gamePath(game.slug),
    image: `/games/${game.slug}.jpg`,
  });
}

// Double taps and pinches are moves in a game, so they must not zoom the page.
export const viewport: Viewport = { themeColor: '#17203a', viewportFit: 'cover', maximumScale: 1, userScalable: false };

export default async function Page({ params }: Props) {
  const game = findGame((await params).slug);
  if (!game) notFound();
  return (
    <>
      <JsonLd data={gameData(game)} />
      <GamePage slug={game.slug} />
    </>
  );
}
