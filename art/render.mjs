// Draws the pictures of the games with art/scene.html in Chrome, then saves them in public/.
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
const SCENES = { 'lucky-ludu': 0, 'cap-flick': 1, 'biskut-box': 2, 'dice-race': 3, jutai: 4, hero: 5 };

const [only, quality] = process.argv.slice(2);
if (only && !(only in SCENES)) throw new Error(`Unknown picture "${only}". Choose from: ${Object.keys(SCENES).join(', ')}`);

const work = mkdtempSync(join(tmpdir(), 'goribco-art-'));
try {
  for (const name of only ? [only] : Object.keys(SCENES)) {
    const [w, h] = name === 'hero' ? [2200, 1034] : [960, 720];
    const png = join(work, `${name}.png`);
    const page = `file://${resolve('art/scene.html')}?s=${SCENES[name]}&w=${w}&h=${h}&n=${quality ?? 220}`;
    execFileSync(
      CHROME,
      ['--headless=new', `--user-data-dir=${join(work, 'chrome')}`, '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`, `--screenshot=${png}`, page],
      { stdio: 'ignore' }
    );
    if (quality) {
      mkdirSync('art/draft', { recursive: true });
      await sharp(png).toFile(`art/draft/${name}.png`);
    } else await save(name, png);
    console.log(name);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

async function save(name, png) {
  if (name === 'hero') {
    for (const width of [1200, 2200]) await sharp(png).resize(width).webp({ quality: 82 }).toFile(`public/hero-${width}.webp`);
    return;
  }
  mkdirSync('public/games', { recursive: true });
  await sharp(png).webp({ quality: 84 }).toFile(`public/games/${name}.webp`);
  await sharp(png).resize(1200, 630).jpeg({ quality: 82 }).toFile(`public/games/${name}.jpg`); // link previews
}
