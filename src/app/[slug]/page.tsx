import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { GamePage } from '@/components/GamePage';
import { GAMES, findGame } from '@/games/catalogue';
import { BASE_PATH } from '@/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = findGame((await params).slug);
  if (!game) return {};
  const url = `${BASE_PATH}/${game.slug}/`;
  return {
    title: game.name,
    description: `${game.text.en.about} Free, in the browser.`,
    alternates: { canonical: url },
    openGraph: {
      title: game.name,
      description: game.text.en.about,
      url,
      images: [`${BASE_PATH}/games/${game.slug}.jpg`],
    },
  };
}

// Double taps and pinches are moves in a game, so they must not zoom the page.
export const viewport: Viewport = { themeColor: '#17203a', viewportFit: 'cover', maximumScale: 1, userScalable: false };

export default async function Page({ params }: Props) {
  const game = findGame((await params).slug);
  if (!game) notFound();
  return <GamePage slug={game.slug} />;
}
