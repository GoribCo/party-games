import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('about', 'en');

export default function AboutPage() {
  return <ContentRoute id="about" lang="en" />;
}
