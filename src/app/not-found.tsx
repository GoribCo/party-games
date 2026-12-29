import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="site-wrap min-h-[60vh] py-20">
        <h1 className="text-4xl font-bold tracking-tight">There is no game here</h1>
        <p className="mt-3 text-lg text-dim">The link may be old, or the address has a typing mistake.</p>
        <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-marigold px-5 font-semibold text-navy hover:bg-[#f0ae00]">
          See all games
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
