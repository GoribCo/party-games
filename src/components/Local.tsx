'use client';

import type { ReactNode } from 'react';
import { useLang } from '@/i18n/settings';
import type { Lang } from '@/i18n/strings';

/** Something that is ready in every language; shows the one of the visitor. */
export const Local = ({ v }: { v: Record<Lang, ReactNode> }) => v[useLang()];
