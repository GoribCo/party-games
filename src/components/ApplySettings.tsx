'use client';

import { useEffect } from 'react';
import { useLang, useSetting } from '@/i18n/settings';

/** Puts the choices on <html>, where globals.css reads them. */
export function ApplySettings() {
  const [theme] = useSetting('theme');
  const [fontSize] = useSetting('fontSize');
  const lang = useLang();

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.theme = theme ?? 'system';
    root.dataset.font = fontSize ?? 'medium';
  }, [theme, fontSize, lang]);
  return null;
}

/** The same before the page is painted, so a dark page never flashes white. */
export const SETTINGS_SCRIPT = `try{var d=document.documentElement.dataset;d.theme=localStorage.getItem('theme')||'system';d.font=localStorage.getItem('fontSize')||'medium'}catch(e){}`;
