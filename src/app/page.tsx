import { Catalogue } from '@/components/Catalogue';
import { Hero } from '@/components/Hero';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function HomePage() {
  return (
    <>
      <SiteHeader onHero />
      <main>
        <Hero />
        <div className="site-wrap py-16 sm:py-24">
          <Catalogue />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
