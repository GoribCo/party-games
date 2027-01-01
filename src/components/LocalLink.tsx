'use client';

import Link from 'next/link';
import { localPath } from '@/i18n/paths';
import { useLang } from '@/i18n/settings';

/** A link to a page of this site, in the visitor's language. */
export function LocalLink({ href, ...rest }: Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string }) {
  return <Link href={localPath(useLang(), href)} {...rest} />;
}
