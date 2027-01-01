import { SITE, getPage } from '@/content';
import { PAGE_IDS, type PageId } from '@/content/pageIds';
import { GAMES, fewestPlayers, gamePath } from '@/games/catalogue';
import type { GameInfo } from '@/games/types';
import { MAIN_LANG } from '@/i18n/paths';
import { LANGUAGES } from '@/i18n/strings';
import { absoluteUrl } from '@/seo/jsonLd';

export const dynamic = 'force-static';

const OTHERS = Object.keys(LANGUAGES).filter((lang) => lang !== MAIN_LANG);

const link = (name: string, path: string, text: string) => `- [${name}](${absoluteUrl(path)}): ${text}`;

function gameLine(game: GameInfo) {
  const [min, max] = [fewestPlayers(game), game.players.max];
  const players = `${min === max ? min : `${min} to ${max}`} ${max === 1 ? 'player' : 'players'}`;
  const facts = [players, game.computer && 'one person can play the computer', `from age ${game.age}`];
  return link(game.name, gamePath(game.slug), `${game.text.en.about} (${facts.filter(Boolean).join(', ')})`);
}

function pageLine(id: PageId) {
  const { title, description } = getPage(id).text.en;
  return link(title, `/${id}/`, description);
}

/** An overview of the site for AI answer engines, in the form of https://llmstxt.org */
export function GET() {
  const alone = GAMES.filter((g) => fewestPlayers(g) === 1).length;
  const most = Math.max(...GAMES.map((g) => g.players.max));
  const text = `# ${SITE.name}

> ${SITE.description}

- ${GAMES.length} games, ${alone} of them also for one person; up to ${most} players
- One phone, tablet or computer is enough for the whole group
- Free, without ads, accounts or visitor statistics
- Works without internet after the first visit
- Languages: ${Object.values(LANGUAGES).join(', ')}. The addresses below are in English; with ${OTHERS.map((lang) => `/${lang}/`).join(', ')} after ${absoluteUrl('')} they are in the other languages

Made by [GoribCo](${SITE.links.GoribCo}). The code is on [GitHub](${SITE.repository}). The rules of a game are on its page.

## Pages

${PAGE_IDS.map(pageLine).join('\n')}

## Games

${GAMES.map(gameLine).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
