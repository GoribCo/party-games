# GoribCo Games

All GoribCo games on one site: browse them, then play in the browser. No server, database or account.
Built with Next.js (static export), TypeScript and Tailwind CSS. The site lives at https://goribco.github.io/games/.

## Work on it

Use Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:3000
npm run check    # lint, types and tests
npm run build    # static site in out/
```

## Add a game

1. Make a folder `src/games/<slug>/` with:
   - `Game.tsx`: the game, as the default export. It runs only in the browser.
   - `info.ts`: name, rules, player count and colour. Copy one from another game.
   - `Cover.tsx`: a 400×240 svg for the list.
2. Add its info to the list in `src/games/catalogue.ts`.
3. Add one line to `src/games/components.tsx`. TypeScript reports an error until you do.

The list, the page at `/<slug>/`, the sitemap and offline play follow from that.

Useful parts for a game:

- `min-h-(--screen)`: the height under the top bar.
- `shared/GameActions`: puts the game's buttons (Quit, Sound) in the top bar.
- `shared/`: dice, confetti and setup controls.
- Keep rules in `logic/`, free of React, with tests next to them.
- Give localStorage keys the game's name as a prefix, because all games share one origin.

## Deploy

The repository must be `GoribCo/games`, with **Settings → Pages → Source** set to **GitHub Actions**.
Each push to `main` runs the checks, builds and deploys.

On another domain, set it in **Settings → Pages**; the base path follows by itself. Then add
`SITE_ORIGIN=https://example.com` to the build command in `.github/workflows/deploy.yml`, for link previews and the sitemap.
To host it under a path somewhere else, build with `PAGES_BASE_PATH=/some/path npm run build` and upload `out/`.
