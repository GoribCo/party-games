import { SiteDocument } from '@/components/SiteDocument';
import { siteMetadata } from '@/seo/metadata';

export { siteViewport as viewport } from '@/seo/metadata';
export const metadata = siteMetadata('en');

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
