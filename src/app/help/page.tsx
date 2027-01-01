import { ContentRoute, contentMetadata } from '@/components/ContentRoute';

export const metadata = contentMetadata('help');

export default function HelpPage() {
  return <ContentRoute id="help" />;
}
