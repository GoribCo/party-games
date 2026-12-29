'use client';

import type { StringKey } from './strings';
import { useText } from './settings';

/** Translated text inside a server component: <T k="seeAll" /> */
export function T({ k }: { k: StringKey }) {
  return useText().t(k);
}
