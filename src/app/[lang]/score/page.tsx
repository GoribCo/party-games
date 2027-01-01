import { ScoreRoute, scoreMetadata } from '@/components/ScoreRoute';
import type { Lang } from '@/i18n/strings';

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) =>
  scoreMetadata((await params).lang as Lang);

export default ScoreRoute;
