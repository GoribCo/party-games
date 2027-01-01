import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('terms');

export default function TermsPage() {
  return <ContentRoute id="terms" />;
}
