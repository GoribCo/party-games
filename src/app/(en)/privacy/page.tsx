import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('privacy', 'en');

export default function PrivacyPage() {
  return <ContentRoute id="privacy" lang="en" />;
}
