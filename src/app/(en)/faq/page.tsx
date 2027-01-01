import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('faq', 'en');

export default function FaqPage() {
  return <ContentRoute id="faq" lang="en" />;
}
