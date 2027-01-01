import { Catalogue } from '@/components/Catalogue';
import { JsonLd } from '@/components/JsonLd';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { homeData } from '@/seo/jsonLd';

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={homeData()} />
      <SiteHeader />
      <main className="site-wrap flex flex-1 flex-col py-2 lg:pb-4">
        <Catalogue />
      </main>
      <SiteFooter />
    </div>
  );
}
