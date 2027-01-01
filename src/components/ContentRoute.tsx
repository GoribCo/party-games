import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE, getPage, type Page } from '@/content';
import type { PageId } from '@/content/pageIds';
import { STRINGS, type Lang } from '@/i18n/strings';
import { contentPageData } from '@/seo/jsonLd';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from './JsonLd';
import { Local } from './Local';
import { Markdown } from './Markdown';
import { SiteFooter, SiteHeader } from './SiteChrome';

/** Title and description for search engines, in English like the stored page. */
export function contentMetadata(id: PageId): Metadata {
  const { title, description } = getPage(id).text.en;
  return pageMetadata({ title, description, path: `/${id}/` });
}

/** A page to read, from contents/pages/<id>/. */
export function ContentRoute({ id }: { id: PageId }) {
  const { text, updated } = getPage(id);
  const article = (lang: Lang, { title, description, body }: Page) => {
    const date = new Date(updated).toLocaleDateString(lang, { dateStyle: 'long', timeZone: 'UTC' });
    return (
      <article lang={lang} className="max-w-[42rem] animate-rise text-lg leading-relaxed wrap-break-word">
        <h1 className="text-4xl leading-tight font-medium tracking-tight text-balance in-lang-indic:leading-normal in-lang-indic:tracking-normal">
          {title}
        </h1>
        <p className="mt-4 text-xl leading-normal text-dim in-lang-indic:leading-relaxed">{description}</p>
        {id === 'contact' && SITE.email && <Markdown>{`[${SITE.email}](mailto:${SITE.email})`}</Markdown>}
        <Markdown>{body}</Markdown>
        <p className="mt-10 border-t border-line pt-4 text-base text-dim">
          {STRINGS[lang].updated.replace('{date}', date)}
        </p>
      </article>
    );
  };
  const all = Object.fromEntries(Object.entries(text).map(([lang, page]) => [lang, article(lang as Lang, page)]));

  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={contentPageData(id)} />
      <SiteHeader />
      <main className="site-wrap flex-1 pt-6 pb-10 lg:pt-10">
        <Local v={all as Record<Lang, ReactNode>} />
      </main>
      <SiteFooter />
    </div>
  );
}
