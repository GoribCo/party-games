import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('about');

export default function AboutPage() {
  return <ContentRoute id="about" />;
}
