// Draws the pictures of the games with art/scene.html in Chrome, then saves them in public/games/: a wide one, and a tall one for the homepage.
//   node art/render.mjs            every picture (some minutes)
//   node art/render.mjs jutai      one picture
//   node art/render.mjs jutai 30   a quick, grainy draft in art/draft/ (the number is the quality)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// the numbers are the scenes (SC) in scene.html
const SCENES = {
  'lucky-ludu': 0,
  'cap-flick': 1,
  'biskut-box': 2,
  'dice-race': 3,
  jutai: 4,
  'chor-dakat': 7,
  'poison-candy': 8,
  'swap-sides': 9,
  push: 10,
  'find-in-order': 11,
  'guess-my-number': 12,
  'number-tic-tac-toe': 13,
  'empty-your-hand': 14,
  'remember-the-pictures': 15,
  'number-hunt': 16,
  'ink-fold': 17,
  'send-across': 18,
  'spiral-race': 19,
  'connect-the-numbers': 20,
  'draw-and-remember': 21,
  'guess-the-word': 22,
  'before-and-after': 23,
  'dice-rows': 24,
  'color-it': 25,
  'make-ten': 26,
  'make-seven': 27,
  'plus-or-minus': 28,
  bingo: 29,
  butterflies: 30,
  'six-lanes': 31,
  'round-jump': 32,
  'match-the-dots': 33,
  'word-ladder': 34,
  'number-tower': 35,
  twelve: 36,
  'tug-of-war': 37,
  'domino-chain': 38,
  'higher-card': 39,
  'snowball-fight': 40,
  'color-numbers': 41,
  'take-the-row': 42,
  'steal-the-pile': 43,
  'the-witch': 44,
  bluff: 45,
  'three-secret-cards': 46,
  'go-fish': 47,
  'sliding-numbers': 48,
  'color-code': 49,
  'l-game': 50,
  'black-hole': 51,
  triangles: 52,
  'circle-the-dots': 53,
  'star-rows': 54,
  'spider-web': 55,
  'maze-race': 56,
  'secret-code': 57,
  countdown: 58,
  'odd-and-even': 59,
  'matching-sides': 60,
  'left-or-right': 61,
  'stop-or-roll': 62,
  'hot-potato': 63,
  'odd-one-out': 64,
  'sholo-guti': 65,
};
const SHAPES = { '': [960, 720], '-tall': [930, 1100] };

const [only, quality] = process.argv.slice(2);
if (only && !(only in SCENES))
  throw new Error(`Unknown picture "${only}". Choose from: ${Object.keys(SCENES).join(', ')}`);

const work = mkdtempSync(join(tmpdir(), 'goribco-art-'));
try {
  for (const slug of only ? [only] : Object.keys(SCENES)) {
    for (const [shape, [w, h]] of Object.entries(SHAPES)) {
      const name = slug + shape;
      const png = join(work, `${name}.png`);
      const page = `file://${resolve('art/scene.html')}?s=${SCENES[slug]}&w=${w}&h=${h}&n=${quality ?? 150}&tall=${shape ? 1 : 0}`;
      // Chrome sometimes loses the graphics card and leaves an empty page
      let tries = 0;
      do {
        if (++tries > 4) throw new Error(`Chrome could not draw ${name}`);
        execFileSync(
          CHROME,
          [
            '--headless=new',
            `--user-data-dir=${join(work, 'chrome')}`,
            '--hide-scrollbars',
            '--force-device-scale-factor=1',
            `--window-size=${w},${h}`,
            `--screenshot=${png}`,
            page,
          ],
          { stdio: 'ignore' }
        );
      } while (await isEmpty(png));
      if (quality) {
        mkdirSync('art/draft', { recursive: true });
        await sharp(png).toFile(`art/draft/${name}.png`);
      } else await save(name, png);
      console.log(name);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

async function isEmpty(png) {
  const { channels } = await sharp(png).stats();
  return channels.slice(0, 3).every((c) => c.stdev < 8);
}

async function save(name, png) {
  mkdirSync('public/games', { recursive: true });
  await sharp(png).webp({ quality: 84 }).toFile(`public/games/${name}.webp`);
  if (!name.endsWith('-tall'))
    await sharp(png).resize(1200, 630).jpeg({ quality: 82 }).toFile(`public/games/${name}.jpg`); // link previews
}
