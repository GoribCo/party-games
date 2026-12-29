import { Catalogue } from '@/components/Catalogue';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="site-wrap flex flex-1 flex-col py-2 lg:pb-4">
        <Catalogue />
      </main>
      <SiteFooter />
    </div>
  );
}
