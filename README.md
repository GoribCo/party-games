# Gorib Party Games

All GoribCo games on one site: browse them, then play in the browser. No server, database or account.
Built with Next.js (static export), TypeScript and Tailwind CSS. The site lives at https://goribco.github.io/games/.

## Work on it

Use Node.js 22 or newer and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # lint, types and tests
pnpm build    # static site in out/
```

To try it on a phone in the same Wi-Fi, run `pnpm dev` and open the "Network" address it prints. After changing to
another Wi-Fi, start `pnpm dev` again.

## Add a game

1. Make a folder `src/games/<slug>/` with:
   - `Game.tsx`: the game, as the default export. It runs only in the browser.
   - `info.ts`: name, player count, what the homepage chooses and shows games by (kinds, level, age, what it trains: see `types.ts`), and the description and rules in each language. English is needed;
     a missing language falls back to it.
   - `texts.ts`: the words on the game's screens, in each language. Add it to the list in `src/games/shared/texts.test.ts`.
2. Add its info to the list in `src/games/catalogue.ts`.
3. Add one line to `src/games/components.tsx`. TypeScript reports an error until you do.
4. Add its pictures to `public/games/`: `<slug>.webp` (960×720), `<slug>-tall.webp` (930×1100, for the homepage) and
   `<slug>.jpg` (1200×630, for link previews). See below.

The list, the page at `/<slug>/`, the sitemap and offline play follow from that.

Useful parts for a game:

- `min-h-(--screen)`: the height under the top bar.
- `shared/GameActions`: puts the game's own buttons, such as Quit, in the top bar.
- `shared/SetupScreen`: the setup screen with players and names, and `RulePicker` for the ways to play. One game with several
  variations is one card on the homepage; the variation is chosen here and kept as `rule` in the game's config.
- `shared/names`: `useNames`, the players' names. They are saved in the browser and shared by all games.
- `shared/GameFlow`: the way from the first screen through the setup to the game and back. `shared/GameFrame` puts the paper
  background and the Quit button around a game, and `shared/ResultScreen` is an end without a board.
- `shared/BoardParts`: a board on one screen without scrolling, upright and sideways (`BOARD_SCREEN`, `BOARD_AREA`), the message
  above it and the large button under it.
- `shared/BoardLayout`: the usual screen of a game made of these: points, message, board, and what to do now under it.
  `shared/OwnBoards` shows a board for each player, and `shared/SimpleSetup` is a setup screen with players and a few choices.
- `shared/RollButton` and `shared/DrawButton`: roll one or two dice, or draw cards, each with its animation.
- `shared/useCountdown` and `shared/useLag`: a clock that runs down, and a value as it was a moment ago, so that a move can be seen.
- `shared/playerColors` and `shared/ResultButtons`: six player colours that suit white text, and "Play Again" with "New Game".
- `shared/PlayerList` and `shared/ResultList`: everybody's points during a game, and the final order with the winners.
- `shared/NumberCard`, `shared/suits` and `shared/shuffle`: number cards, their four colours with a sign each, and a fair shuffle.
- `shared/strokes`: lines drawn with a finger, and how close two lines come to each other.
- `shared/words`: easy words in five languages, and `lettersOf`, which splits a word into letters.
- `shared/testRandom`: `seeded`, repeatable random numbers for tests that play whole games.
- `shared/PassPhone`: "Give the phone to …", for games where people play one after the other or in secret on one phone.
- `shared/sound`: `playSound` and `vibrate`. Sound is switched off in the settings, for all games at once.
- `shared/`: dice and confetti. The table colour `bg-table` is the blue of the pictures.
- Keep rules in `logic/`, free of React, with tests next to them.
- Give localStorage keys the game's name as a prefix, because all games share one origin.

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

The site's texts are in `src/i18n/strings.ts`. To add a language, add it to `LANGUAGES` and `STRINGS` there.
The screens inside the games follow the language too: each game has its words in `src/games/<slug>/texts.ts`, and the words
they share are in `src/games/shared/texts.ts`. A test checks that no language misses a text.

## Deploy

The repository must be `GoribCo/games`, with **Settings → Pages → Source** set to **GitHub Actions**.
Each push to `main` runs the checks, builds and deploys.

On another domain, set it in **Settings → Pages**; the base path follows by itself. Then add
`SITE_ORIGIN: https://example.com` to the build step in `.github/workflows/deploy.yml`, for link previews and the sitemap.
To host it under a path somewhere else, build with `PAGES_BASE_PATH=/some/path pnpm build` and upload `out/`.
