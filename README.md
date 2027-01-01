# Gorib Party Games

All GoribCo games on one site: browse them, then play in the browser. No server, database or account.
Built with Next.js (static export), TypeScript and Tailwind CSS. The site lives at https://goribco.github.io/party-games/.

## Work on it

Use Node.js 22 or newer and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm format   # tidy up the code with Prettier
pnpm check    # format, lint, types and tests
pnpm build    # static site in out/
```

To try it on a phone in the same Wi-Fi, run `pnpm dev` and open the "Network" address it prints. After changing to
another Wi-Fi, start `pnpm dev` again.

## Where things are

```
src/
  app/             pages of the site (Next.js)
  components/      parts of the site: list of games, settings, the bar around a game
  i18n/            languages and the site's own texts
  styles/          look of the site and of everything the games share
    theme.css      colors, fonts, shadows
    animations.css movements, and their reduced version
    base.css       basics for every page
    parts/         dice, number cards, boards, the page around a game
  games/
    catalogue.ts   the list of games
    components.tsx loads a game when somebody opens it
    types.ts       what the site knows about a game
    shared/        parts for all games, see below
    <slug>/        one folder for each game
```

A game's folder:

```
Game.tsx           joins the parts below; about ten lines
info.ts            name, players, kinds, and the description and rules in each language
texts.ts           the words on its screens, in each language
<slug>.css         only what no other game needs
logic/             the rules, without React, with tests next to them
components/
  GameSetup.tsx    what to choose before a game
  GameBoard.tsx    the game itself (GamePlay.tsx where it has several screens)
```

Two rules are checked by `pnpm lint`: `logic/` does not use React, and a game does not import from another game.
What two games need goes to `src/games/shared/`.

## Change the look

| To change | Go to |
|---|---|
| Colors, fonts, shadows, light and dark | `src/styles/theme.css` |
| All buttons of the games | `src/games/shared/ui/Button.tsx` |
| The colors of the players | `src/games/shared/players/playerColors.ts` |
| The first screen of every game | `src/games/shared/flow/GameHome.tsx` |
| The setup screen | `src/games/shared/setup/` |
| The screen around a board: points, message, button | `src/games/shared/board/BoardLayout.tsx` and `BoardParts.tsx` |
| The end of a game | `src/games/shared/results/` |
| Dice, number cards, boards | `src/styles/parts/` |
| Words all games share | `src/games/shared/texts.ts` |

Lucky Ludu, Dice Race and Cap Flick have player colors of their own in `logic/constants.ts`.

## Add a game

The quickest way is to copy the folder of a similar game. `twelve` is a small one with dice, `stop-or-roll` has choices in its
setup, `sholo-guti` has a computer player.

1. Make the folder `src/games/<slug>/` with the files above. `Game.tsx` is only this:

   ```tsx
   export default function Twelve() {
     return <GameFlow info={twelve} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
   }
   ```

   `GameFlow` shows the first screen, the setup and the game, and starts a new one with somebody else. The first screen uses `intro`
   and `facts` from `texts.ts`. Chor Dakat and Biskut Box do without `GameFlow`, because they have computers at the table and a saving of their own.

   The state of the game goes in `useKept` instead of `useState`. Then an unfinished game is kept after every move, and the
   winners get on the score page. When the form of a state changes, raise `VERSION` in `flow/kept.ts`, so that nobody goes on
   with a game the new code cannot read.
2. Add its info to the list in `src/games/catalogue.ts`.
3. Add one line to `src/games/components.tsx`. TypeScript reports an error until you do.
4. Add its pictures to `public/games/`: `<slug>.webp` (960×720), `<slug>-tall.webp` (930×1100, for the homepage) and
   `<slug>.jpg` (1200×630, for link previews). See below.

The list, the page at `/g/<slug>/`, the sitemap, offline play and the check of its texts follow from that.
English is needed in `info.ts`; a missing language falls back to it. `texts.ts` needs every language.

One game with several variations is one card on the homepage; the variation is chosen in the setup and kept as `rule` in the
game's config. Every config has `names`, one for each player.

### Shared parts

- `flow/`: the way through a game. `GameFlow`; `GameFrame` puts the paper background around a game; `PassPhone` and
  `HandOver` say "Give the phone to …"; `BarBack` tells the Back button in the top bar where a screen came from.
- `setup/`: `SimpleSetup` asks for the players and a list of choices: ways to play, numbers, a number to count up and down, or
  anything else. `SetupScreen` has the pieces it is made of.
- `board/`: `BoardLayout` is the usual screen of a game: points, message, board, and what to do now under it, without scrolling,
  upright and sideways. `OwnBoards` shows a board for each player, `PlayerList` everybody's points.
- `results/`: "Play Again" with "New Game", the final order, and an end without a board.
- `cards/`: number cards, a hand of cards, drawing cards, and the four colors with a sign each.
- `dice/`: rolling one or two dice, with the animation.
- `players/`: the names, saved in the browser for all games, and eight colors that suit white text.
- `ui/`: `Button` and `BigNumber`.
- `hooks/`: `useCountdown`, `useDelay`, and `useLag`, a value as it was a moment ago, so that a move can be seen.
- `logic/`: `shuffle`, `words` (easy words in five languages), `strokes` (lines drawn with a finger), and `testRandom`,
  repeatable random numbers for tests that play whole games.
- `clock.ts`: the time in the games, which stands still while the menu or the rules are open. Use `later`, `every`, `everyFrame`
  and `gameNow` instead of `setTimeout` and `performance.now()`.
- `sound.ts`: `playSound` and `vibrate`. Every button, link and choice clicks softly by itself (`components/TapSounds.tsx`), unless the tap has just played another sound. `texts.ts`: `useGameTexts` for a game, `useCommonTexts` for a shared part.

`min-h-(--screen)` is the height under the top bar. Give localStorage keys the game's name as a prefix, because all games
share one origin.

## Pictures

`art/scene.html` draws the pictures: real 3D shapes in one blue studio, all in the same daylight. To make one for a
new game, add its shape and a scene number there, add the game to `SCENES` in `art/render.mjs`, then run:

```sh
node art/render.mjs <slug> 30   # quick draft in art/draft/
node art/render.mjs <slug>      # final pictures in public/games/
```

This needs Google Chrome. Set `CHROME` to its path if it is not in the usual place on a Mac.

## Settings and languages

The button at the top right sets theme, font size and language. It saves them as `theme`, `fontSize` and `uiLang`,
the same names as gorib.tech, so on goribco.github.io both sites share the choice.

The home page keeps two lists in the browser, the favorites and the last six games played (`src/games/myGames.ts`). A game
counts as played when it starts, not when its page opens. The score page `/score/` shows the finished games of the last three days, from `src/games/shared/scores.ts`. The search is in `src/games/search.ts`.

The site's texts are in `contents/`. To add a language, add its files there and the language to `src/i18n/strings.ts`.
The screens inside the games follow the language too: each game has its words in `src/games/<slug>/texts.ts`, and the words
they share are in `src/games/shared/texts.ts`. A test checks that no language misses a text.

## Contents

The texts of the site are in `contents/`, in the same style as gorib.tech:

- `contents/site.md`: name, title, description, email and links. With an `email`, the Contact page shows it.
- `contents/pages/<page>/<lang>.md`: About, Help, FAQ, Contact, Privacy and Terms, in Markdown.
- `contents/ui/<lang>.json`: the words of the site itself, such as buttons and settings.

```markdown
---
title: "Help"
description: "One or two sentences: the first lines of the page, and the text in search results."
updated: 2027-01-01        # only in en.md: change it when the meaning of the page changes
---

## A heading

Text in Markdown, with links such as [Contact](/contact/); the base path is added by itself.
```

`{games}`, `{alone}` (games for one person) and `{most}` (players) are counted from the list of games. In the FAQ every `##`
heading is a question, which search engines get too. All languages have the same headings, lists and links in the same
order; `pnpm test` checks that.

Keep Privacy true: when the site stores something new or loads anything from another server, write it there.

To add a page: add its name to `PAGE_IDS` in `src/content/pageIds.ts` and to `contents/ui/`, write
`contents/pages/<page>/` in every language, and copy a `src/app/(en)/<page>/page.tsx`, and choose an icon in
`src/components/MoreMenu.tsx`. The footer, sitemap and `llms.txt` follow.

The rules of each game stay with the game, in `src/games/<slug>/info.ts`.

## Search engines

A game is at `/g/<slug>/`. Until January 2027 it was at `/<slug>/`; `scripts/old-addresses.mjs` makes a small page there that
leads to the new address, so old links and bookmarks still work.

Each page has its own title, description, address and link preview (`src/seo/metadata.ts`) and structured data
(`src/seo/jsonLd.ts`). The build also writes `sitemap.xml`, `robots.txt`, and `llms.txt` for AI answer engines.

Crawlers read `robots.txt` only at the root of a domain. So the one that counts is in the repository
`GoribCo/goribco.github.io`, and it should name `https://goribco.github.io/party-games/sitemap.xml`.

Every page has an address in each language: `/help/` in English, `/bn/help/` in Bangla. Each names the others with
`hreflang`, in its head and in the sitemap. An address without a language shows the language the visitor has chosen, or that
of the browser; choosing another one in the settings changes the address too. English is in `src/app/(en)/`, all others in
`src/app/[lang]/`. Links inside the site go through `LocalLink`, which keeps the language.

For offline play only the pages without a language are saved; without internet the others lead to them.

## Deploy

The repository is `GoribCo/party-games`, with **Settings → Pages → Source** set to **GitHub Actions**.
Each push to `main` runs the checks, builds and deploys.

On another domain, set it in **Settings → Pages**; the base path follows by itself. Then add
`SITE_ORIGIN: https://example.com` to the build step in `.github/workflows/deploy.yml`, for link previews and the sitemap.
To host it under a path somewhere else, build with `PAGES_BASE_PATH=/some/path pnpm build` and upload `out/`.
