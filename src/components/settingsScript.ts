/**
 * Does the same as ApplySettings before the page is painted, so a dark page never flashes white. It must not be in a
 * 'use client' file: <head> would then wait for that file, and React sometimes lost its place on the page (error 418).
 */
export const SETTINGS_SCRIPT = `try{var d=document.documentElement.dataset;d.theme=localStorage.getItem('theme')||'system';d.font=localStorage.getItem('fontSize')||'medium'}catch(e){}`;
