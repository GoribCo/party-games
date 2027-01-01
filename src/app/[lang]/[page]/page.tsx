import { ContentRoute, contentMetadata } from '@/components/ContentRoute';
import { PAGE_IDS, type PageId } from '@/content/pageIds';
import type { Lang } from '@/i18n/strings';

type Props = { params: Promise<{ lang: string; page: string }> };

// the pages of contents/pages/ in every language but English
export const dynamicParams = false;
export const generateStaticParams = () => PAGE_IDS.map((page) => ({ page }));
export async function generateMetadata({ params }: Props) {
  const { page, lang } = await params;
  return contentMetadata(page as PageId, lang as Lang);
}

export default async function Page({ params }: Props) {
  const { page, lang } = await params;
  return <ContentRoute id={page as PageId} lang={lang as Lang} />;
}
