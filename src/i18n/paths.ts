import { isLang, type Lang } from './strings';

/** The language whose pages have no language in their address. */
export const MAIN_LANG = 'en';

/** The address of a page in a language: /help/ is /bn/help/ in Bangla. */
export const localPath = (lang: Lang, path: string) => (lang === MAIN_LANG ? path : `/${lang}${path}`);

/** Takes an address apart; without a language in it, `lang` is null. */
export function splitPath(address: string): { lang: Lang | null; path: string } {
  const [, lang, path] = /^\/([a-z]{2})(\/.*)?$/.exec(address) ?? [];
  return isLang(lang) && lang !== MAIN_LANG ? { lang, path: path ?? '/' } : { lang: null, path: address };
}
