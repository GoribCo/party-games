import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { T } from '@/i18n/T';

export const metadata: Metadata = { title: 'Page not found', alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="site-wrap min-h-[60vh] py-20">
        <h1 className="text-4xl font-medium tracking-tight">
          <T k="notFound" />
        </h1>
        <p className="mt-3 text-lg text-dim">
          <T k="notFoundText" />
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-ink px-5 font-semibold text-paper"
        >
          <T k="seeAll" />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
