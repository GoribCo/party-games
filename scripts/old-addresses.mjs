// Runs after `next build`. Until January 2027 a game had the address /<slug>/; now it is /g/<slug>/. GitHub Pages cannot
// redirect, so every old address gets a small page that sends people and search engines to the new one.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

const OUT = 'out';
const find = (html, pattern, what) => {
  const found = html.match(pattern)?.[1];
  if (!found) throw new Error(`no ${what}`);
  return found;
};

/** Relative, so that it works under any base path. */
async function forward(from, to) {
  await mkdir(`${OUT}/${from}`, { recursive: true });
  const html = await readFile(`${OUT}/${from}/${to}index.html`, 'utf8');
  const title = find(html, /<title>([^<]*)</, 'title');
  const address = find(html, /<link rel="canonical" href="([^"]+)"/, 'canonical address');
  await writeFile(
    `${OUT}/${from}/index.html`,
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<link rel="canonical" href="${address}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace('${to}' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p>This page has moved: <a href="${to}">${title}</a></p></body>
</html>
`
  );
}

const games = (await readdir(`${OUT}/g`, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && existsSync(`${OUT}/g/${entry.name}/index.html`))
  .map(({ name }) => name);
for (const slug of games) {
  // never over a page of the site
  if (existsSync(`${OUT}/${slug}/index.html`)) throw new Error(`/${slug}/ is a page already`);
  await forward(slug, `../g/${slug}/`);
}
await forward('g', '../'); // somebody who shortens the address of a game
console.log(`old addresses: ${games.length} games lead to /g/`);
