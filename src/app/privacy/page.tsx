import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('privacy');

export default function PrivacyPage() {
  return <ContentRoute id="privacy" />;
}
