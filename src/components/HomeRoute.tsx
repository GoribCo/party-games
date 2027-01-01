import type { Lang } from '@/i18n/strings';
import { homeData } from '@/seo/jsonLd';
import { Catalogue } from './Catalogue';
import { JsonLd } from './JsonLd';
import { SiteFooter, SiteHeader } from './SiteChrome';

export function HomeRoute({ lang }: { lang: Lang }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={homeData(lang)} />
      <SiteHeader />
      <main className="site-wrap flex flex-1 flex-col py-2 lg:pb-4">
        <Catalogue />
      </main>
      <SiteFooter />
    </div>
  );
}
