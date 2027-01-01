import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('contact');

export default function ContactPage() {
  return <ContentRoute id="contact" />;
}
