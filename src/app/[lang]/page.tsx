import { HomeRoute } from '@/components/HomeRoute';
import type { Lang } from '@/i18n/strings';

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  return <HomeRoute lang={(await params).lang as Lang} />;
}
