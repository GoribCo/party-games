import { GameRoute, gameMetadata, gameParams } from '@/components/GameRoute';

type Props = { params: Promise<{ slug: string }> };

export { gameViewport as viewport } from '@/components/GameRoute';
export const dynamicParams = false;
export const generateStaticParams = gameParams;
export const generateMetadata = async ({ params }: Props) => gameMetadata((await params).slug, 'en');

export default async function Page({ params }: Props) {
  return <GameRoute slug={(await params).slug} lang="en" />;
}
