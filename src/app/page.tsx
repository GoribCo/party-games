import { Catalogue } from '@/components/Catalogue';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="site-wrap pt-10 pb-20 sm:pt-16">
        <Catalogue />
      </main>
      <SiteFooter />
    </>
  );
}
