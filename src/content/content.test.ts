import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { GAMES } from '@/games/catalogue';
import { LANGUAGES, STRINGS, type Lang, type StringKey } from '@/i18n/strings';
import { SITE, getPage, plainText, sections, siteText } from '.';
import { PAGE_IDS, type PageId } from './pageIds';

const LANGS = Object.keys(LANGUAGES) as Lang[];
const raw = (id: PageId, lang: Lang) => readFileSync(`contents/pages/${id}/${lang}.md`, 'utf8');
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const links = (text: string) => [...text.matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => href);

/** What must be the same in every language: the kind of each line, the links and the numbers. */
const shape = (text: string) => ({
  lines: text
    .split(/^---$/m)
    .slice(2)
    .join('')
    .split('\n')
    .map((line) => /^(#+|-|\d+\.|>|\|)?/.exec(line)![0] || (line.trim() ? 'text' : '')),
  links: links(text),
  numbers: placeholders(text),
});

test('contents/pages/ has the pages of the site and nothing else', () => {
  expect(
    readdirSync('contents/pages')
      .filter((name) => !name.startsWith('.'))
      .sort()
  ).toEqual([...PAGE_IDS].sort());
});

describe.each(PAGE_IDS)('%s', (id) => {
  test('has a route, a real date and an address no game uses', () => {
    expect(existsSync(`src/app/(en)/${id}/page.tsx`)).toBe(true);
    // YAML quietly turns 2027-02-30 into the second of March
    expect(/^updated: (.*)$/m.exec(raw(id, 'en'))?.[1]).toBe(getPage(id).updated);
    // the old address of a game, see scripts/old-addresses.mjs
    expect(GAMES.map((g) => g.slug)).not.toContain(id);
  });

  test.each(LANGS)('is complete in %s', (lang) => {
    const { title, description, body } = getPage(id).text[lang];
    for (const text of [title, description, body]) expect(text).not.toBe('');
    expect(shape(raw(id, lang))).toEqual(shape(raw(id, 'en')));
    expect(placeholders(description + body), 'numbers the site does not know').toEqual([]);
  });

  test('links only to pages that exist', () => {
    for (const href of links(raw(id, 'en')))
      expect(href.startsWith('https://') || PAGE_IDS.some((page) => href === `/${page}/`), href).toBe(true);
  });
});

test('every question has an answer', () => {
  const questions = sections(getPage('faq').text.en.body);
  expect(questions.length).toBeGreaterThan(5);
  for (const { text } of questions) expect(text).not.toBe('');
});

test.each(LANGS)('contents/ui/%s.json has the same words and blanks as the English one', (lang) => {
  expect(Object.keys(STRINGS[lang]).sort()).toEqual(Object.keys(STRINGS.en).sort());
  for (const key of Object.keys(STRINGS.en) as StringKey[]) {
    expect(STRINGS[lang][key].trim(), key).not.toBe('');
    expect(placeholders(STRINGS[lang][key]), key).toEqual(placeholders(STRINGS.en[key]));
  }
});

test('contents/site.md is complete', () => {
  for (const key of ['name', 'title', 'description'] as const) expect(SITE[key], key).toBeTruthy();
  for (const lang of LANGS) for (const text of Object.values(siteText(lang))) expect(text, lang).toBeTruthy();
  for (const href of [SITE.repository, ...Object.values(SITE.links)]) expect(href).toMatch(/^https:\/\//);
  expect(SITE.email).toMatch(/^$|^[^@\s]+@[^@\s]+$/);
});

test('Markdown becomes plain text', () => {
  expect(plainText('See **[Help](/help/)**.')).toBe('See Help.');
});
