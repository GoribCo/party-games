import bn from '../../contents/ui/bn.json';
import en from '../../contents/ui/en.json';
import es from '../../contents/ui/es.json';
import hi from '../../contents/ui/hi.json';
import pt from '../../contents/ui/pt.json';

export type StringKey = Exclude<keyof typeof en, '_name'>;
export type Lang = 'en' | 'bn' | 'es' | 'pt' | 'hi';

/** The words of the site itself, from contents/ui/. */
export const STRINGS: Record<Lang, Record<StringKey, string>> = { en, bn, es, pt, hi };

/** The site's languages with their own names, the same as on gorib.tech. */
export const LANGUAGES: Record<Lang, string> = {
  en: en._name,
  bn: bn._name,
  es: es._name,
  pt: pt._name,
  hi: hi._name,
};
export const isLang = (code: string | null | undefined): code is Lang => !!code && Object.hasOwn(LANGUAGES, code);
