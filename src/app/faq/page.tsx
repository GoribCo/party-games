import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('faq');

export default function FaqPage() {
  return <ContentRoute id="faq" />;
}
