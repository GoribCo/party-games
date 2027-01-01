import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('contact', 'en');

export default function ContactPage() {
  return <ContentRoute id="contact" lang="en" />;
}
