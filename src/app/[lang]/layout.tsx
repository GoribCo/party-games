import type { Metadata } from 'next';
import { SiteDocument } from '@/components/SiteDocument';
import { MAIN_LANG } from '@/i18n/paths';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { siteMetadata } from '@/seo/metadata';

type Props = { params: Promise<{ lang: string }> };

export { siteViewport as viewport } from '@/seo/metadata';

// every language but English, which is at the addresses without a language: src/app/(en)/
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(LANGUAGES)
    .filter((lang) => lang !== MAIN_LANG)
    .map((lang) => ({ lang }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  siteMetadata((await params).lang as Lang);

export default async function LanguageLayout({ children, params }: Props & { children: React.ReactNode }) {
  return <SiteDocument lang={(await params).lang as Lang}>{children}</SiteDocument>;
}
