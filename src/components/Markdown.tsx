import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LocalLink } from './LocalLink';

const link = 'font-medium underline underline-offset-4 hover:no-underline';
const list = 'mt-3 space-y-1.5';

const COMPONENTS: Components = {
  h2: ({ children }) => (
    <h2 className="mt-9 text-2xl leading-snug font-semibold tracking-tight text-balance in-lang-indic:tracking-normal">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-6 text-xl font-semibold">{children}</h3>,
  p: ({ children }) => <p className="mt-3">{children}</p>,
  ul: ({ children }) => <ul className={`${list} list-disc pl-5`}>{children}</ul>,
  ol: ({ children }) => <ol className={`${list} list-decimal pl-6`}>{children}</ol>,
  li: ({ children }) => <li className="pl-1">{children}</li>,
  // a link within the site gets the language and the base path
  a: ({ href = '', children }) =>
    href.startsWith('/') ? (
      <LocalLink href={href} className={link}>
        {children}
      </LocalLink>
    ) : (
      <a href={href} className={link}>
        {children}
      </a>
    ),
};

/** The Markdown of contents/, drawn while the site is built. */
export const Markdown = ({ children }: { children: string }) => (
  <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
    {children}
  </ReactMarkdown>
);
