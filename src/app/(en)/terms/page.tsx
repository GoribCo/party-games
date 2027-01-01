import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('terms', 'en');

export default function TermsPage() {
  return <ContentRoute id="terms" lang="en" />;
}
