import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('help', 'en');

export default function HelpPage() {
  return <ContentRoute id="help" lang="en" />;
}
