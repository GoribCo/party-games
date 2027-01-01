import { GameRoute, gameMetadata, gameParams } from '@/components/GameRoute';
import type { Lang } from '@/i18n/strings';

type Props = { params: Promise<{ lang: string; slug: string }> };

export { gameViewport as viewport } from '@/components/GameRoute';
export const dynamicParams = false;
export const generateStaticParams = gameParams;
export async function generateMetadata({ params }: Props) {
  const { slug, lang } = await params;
  return gameMetadata(slug, lang as Lang);
}

export default async function Page({ params }: Props) {
  const { slug, lang } = await params;
  return <GameRoute slug={slug} lang={lang as Lang} />;
}
