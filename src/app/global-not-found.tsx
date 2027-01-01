import type { Metadata } from 'next';
import { LocalLink } from '@/components/LocalLink';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { SiteDocument } from '@/components/SiteDocument';
import { SITE } from '@/content';
import { T } from '@/i18n/T';
import { siteMetadata } from '@/seo/metadata';

export const metadata: Metadata = {
  ...siteMetadata('en'),
  title: `Page not found | ${SITE.name}`,
  alternates: null,
};

/** Every address that does not exist. It is a whole document, because no layout is around it. */
export default function NotFound() {
  return (
    <SiteDocument lang="en">
      <SiteHeader />
      <main className="site-wrap min-h-[60vh] py-20">
        <h1 className="text-4xl font-medium tracking-tight">
          <T k="notFound" />
        </h1>
        <p className="mt-3 text-lg text-dim">
          <T k="notFoundText" />
        </p>
        <LocalLink
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-ink px-5 font-semibold text-paper"
        >
          <T k="seeAll" />
        </LocalLink>
      </main>
      <SiteFooter />
    </SiteDocument>
  );
}
