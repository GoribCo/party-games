'use client';

import { useEffect } from 'react';
import { BASE_PATH } from '@/site';

/** Saves the site for offline play. scripts/build-sw.mjs writes sw.js after each build. */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(`${BASE_PATH}/sw.js`).catch(() => {}); // the site works without it
  }, []);
  return null;
}
