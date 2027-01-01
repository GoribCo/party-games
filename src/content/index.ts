// Reads contents/ while the site is built. Only for server components and tests; the browser gets the finished pages.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { GAMES, fewestPlayers } from '@/games/catalogue';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import type { PageId } from './pageIds';

const read = (file: string) => matter(readFileSync(join(process.cwd(), 'contents', file), 'utf8'));

interface Site {
  name: string;
  title: string;
  description: string;
  repository: string;
  email: string;
  links: Record<string, string>;
  /** Title and description in the other languages. */
  translations: Record<Exclude<Lang, 'en'>, { title: string; description: string }>;
}

/** contents/site.md */
export const SITE = read('site.md').data as Site;

/** Title and description of the home page. */
export function siteText(lang: Lang) {
  const { title, description } = lang === 'en' ? SITE : SITE.translations[lang];
  return { title, description };
}

/** What {games}, {alone} and {most} stand for, so that the texts stay right when a game is added. */
const COUNTS: Readonly<Record<string, number>> = {
  games: GAMES.length,
  alone: GAMES.filter((g) => fewestPlayers(g) === 1).length,
  most: Math.max(...GAMES.map((g) => g.players.max)),
};

const fillCounts = (text: string, lang: Lang) =>
  text.replace(/\{(\w+)\}/g, (all, name: string) => COUNTS[name]?.toLocaleString(lang) ?? all);

export interface Page {
  title: string;
  /** For search engines; also the first lines of the page. */
  description: string;
  /** Markdown */
  body: string;
}

/** One page in all languages, from contents/pages/<id>/<lang>.md. The English file has the date of the last change. */
export function getPage(id: PageId) {
  const one = (lang: Lang): Page => {
    const { data, content } = read(`pages/${id}/${lang}.md`);
    return {
      title: String(data.title ?? ''),
      description: fillCounts(String(data.description ?? ''), lang),
      body: fillCounts(content.trim(), lang),
    };
  };
  const text = Object.fromEntries((Object.keys(LANGUAGES) as Lang[]).map((lang) => [lang, one(lang)]));
  return {
    updated: new Date(read(`pages/${id}/en.md`).data.updated).toISOString().slice(0, 10),
    text: text as Record<Lang, Page>,
  };
}

/** Cuts Markdown at its "## " headings. */
export const sections = (body: string) =>
  body
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading, ...rest] = part.split('\n');
      return { heading: heading.trim(), text: rest.join('\n').trim() };
    });

/** "See **[Help](/help/)**." → "See Help." */
export const plainText = (markdown: string) => markdown.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('**', '');
