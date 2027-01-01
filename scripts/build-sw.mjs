// Runs after `next build`. Writes out/sw.js, which saves every page and game for offline play.
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';

const OUT = 'out';
const SKIP =
  /(^|\/)(404|_not-found)(\/|\.html|$)|\.map$|^(sw\.js|og\.png|sitemap\.xml|robots\.txt|llms\.txt|games\/.*\.jpg)$|\.DS_Store$/;

// The same pages in other languages are not saved: that would be four times as much to download. Without internet their
// address leads to the page without a language, which then shows the language the visitor has chosen.
const LANGS = (await readdir('contents/ui'))
  .map((file) => file.replace('.json', ''))
  .filter((lang) => /^[a-z]{2}$/.test(lang) && lang !== 'en');
const OTHER_LANGUAGE = new RegExp(`^(${LANGS.join('|')})(/|\\.)`);

const entries = await readdir(OUT, { recursive: true, withFileTypes: true });
const files = entries
  .filter((e) => e.isFile())
  .map((e) => `${e.parentPath}/${e.name}`.replaceAll('\\', '/').slice(OUT.length + 1))
  .filter((file) => !SKIP.test(file) && !OTHER_LANGUAGE.test(file))
  .sort();

const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(`${OUT}/${file}`));

// pages are saved under the address people visit; relative, so the site works at any path
const urls = files.map(
  (file) =>
    './' +
    file
      .replace(/(^|\/)index\.html$/, '$1')
      .split('/')
      .map(encodeURIComponent)
      .join('/')
);

const worker = `// Made by scripts/build-sw.mjs
const PREFIX = 'goribco-games-';
const CACHE = PREFIX + '${hash.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(urls)};

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));

self.addEventListener('activate', (e) => {
  // other GoribCo sites share this origin, so only remove our own old caches
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const LANGUAGE = new RegExp('^' + new URL('./', self.location).pathname + '(${LANGS.join('|')})(/|$)');

const saved = async (req) => (await caches.open(CACHE)).match(req, { ignoreSearch: true });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.url.includes('/_next/static/')) {
    // these have a hash in their name and never change
    e.respondWith(saved(req).then((hit) => hit ?? fetch(req)));
    return;
  }
  // network first, so a new version shows up at once; the saved copy when offline
  e.respondWith(
    fetch(req).catch(async () => {
      const { pathname } = new URL(req.url);
      if (req.mode === 'navigate' && LANGUAGE.test(pathname))
        return Response.redirect(pathname.replace(LANGUAGE, new URL('./', self.location).pathname), 302);
      const hit = (await saved(req)) ?? (req.mode === 'navigate' ? await saved('./') : undefined);
      return hit ?? Response.error();
    })
  );
});
`;
await writeFile(`${OUT}/sw.js`, worker);
console.log(`sw.js: ${files.length} files saved for offline play`);
