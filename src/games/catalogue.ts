import type { Lang } from '@/i18n/strings';
import type { GameInfo } from './types';
import { beforeAndAfter } from './before-and-after/info';
import { bingo } from './bingo/info';
import { biskutBox } from './biskut-box/info';
import { blackHole } from './black-hole/info';
import { bluff } from './bluff/info';
import { butterflies } from './butterflies/info';
import { capFlick } from './cap-flick/info';
import { chorDakat } from './chor-dakat/info';
import { circleTheDots } from './circle-the-dots/info';
import { colorCode } from './color-code/info';
import { colorIt } from './color-it/info';
import { colorNumbers } from './color-numbers/info';
import { connectTheNumbers } from './connect-the-numbers/info';
import { countdown } from './countdown/info';
import { diceRace } from './dice-race/info';
import { diceRows } from './dice-rows/info';
import { dominoChain } from './domino-chain/info';
import { drawAndRemember } from './draw-and-remember/info';
import { emptyYourHand } from './empty-your-hand/info';
import { findInOrder } from './find-in-order/info';
import { goFish } from './go-fish/info';
import { guessMyNumber } from './guess-my-number/info';
import { guessTheWord } from './guess-the-word/info';
import { higherCard } from './higher-card/info';
import { hotPotato } from './hot-potato/info';
import { inkFold } from './ink-fold/info';
import { jutai } from './jutai/info';
import { lGame } from './l-game/info';
import { leftOrRight } from './left-or-right/info';
import { luckyLudu } from './lucky-ludu/info';
import { makeSeven } from './make-seven/info';
import { makeTen } from './make-ten/info';
import { matchTheDots } from './match-the-dots/info';
import { matchingSides } from './matching-sides/info';
import { mazeRace } from './maze-race/info';
import { numberHunt } from './number-hunt/info';
import { numberTicTacToe } from './number-tic-tac-toe/info';
import { numberTower } from './number-tower/info';
import { oddOneOut } from './odd-one-out/info';
import { oddAndEven } from './odd-and-even/info';
import { plusOrMinus } from './plus-or-minus/info';
import { poisonCandy } from './poison-candy/info';
import { push } from './push/info';
import { rememberThePictures } from './remember-the-pictures/info';
import { roundJump } from './round-jump/info';
import { secretCode } from './secret-code/info';
import { sholoGuti } from './sholo-guti/info';
import { sendAcross } from './send-across/info';
import { sixLanes } from './six-lanes/info';
import { slidingNumbers } from './sliding-numbers/info';
import { snowballFight } from './snowball-fight/info';
import { spiderWeb } from './spider-web/info';
import { spiralRace } from './spiral-race/info';
import { starRows } from './star-rows/info';
import { stopOrRoll } from './stop-or-roll/info';
import { stealThePile } from './steal-the-pile/info';
import { swapSides } from './swap-sides/info';
import { takeTheRow } from './take-the-row/info';
import { theWitch } from './the-witch/info';
import { threeSecretCards } from './three-secret-cards/info';
import { triangles } from './triangles/info';
import { tugOfWar } from './tug-of-war/info';
import { twelve } from './twelve/info';
import { wordLadder } from './word-ladder/info';

/** Every game on the site, in the order of the list. Add the game itself in components.tsx. */
const games = [
  beforeAndAfter,
  bingo,
  biskutBox,
  blackHole,
  bluff,
  butterflies,
  capFlick,
  chorDakat,
  circleTheDots,
  colorCode,
  colorIt,
  colorNumbers,
  connectTheNumbers,
  countdown,
  diceRows,
  dominoChain,
  drawAndRemember,
  emptyYourHand,
  findInOrder,
  goFish,
  guessMyNumber,
  guessTheWord,
  diceRace,
  higherCard,
  hotPotato,
  inkFold,
  jutai,
  leftOrRight,
  lGame,
  luckyLudu,
  makeSeven,
  makeTen,
  matchingSides,
  matchTheDots,
  mazeRace,
  numberHunt,
  numberTicTacToe,
  numberTower,
  oddOneOut,
  oddAndEven,
  plusOrMinus,
  poisonCandy,
  push,
  rememberThePictures,
  roundJump,
  secretCode,
  sholoGuti,
  sendAcross,
  sixLanes,
  slidingNumbers,
  snowballFight,
  spiderWeb,
  spiralRace,
  starRows,
  stopOrRoll,
  stealThePile,
  swapSides,
  takeTheRow,
  theWitch,
  threeSecretCards,
  triangles,
  tugOfWar,
  twelve,
  wordLadder,
] as const satisfies readonly GameInfo[];

export type GameSlug = (typeof games)[number]['slug'];

export const GAMES: readonly (GameInfo & { slug: GameSlug })[] = games;

export const findGame = (slug: string) => GAMES.find((game) => game.slug === slug);

/** The fewest people a game needs; the computer can be the second player. */
export const fewestPlayers = ({ players, computer }: GameInfo) => (computer ? 1 : players.min);

export const gameName = (game: GameInfo, lang: Lang) =>
  game.text[lang]?.name ?? (lang === 'bn' ? game.bangla : game.name);

/** The address of a game on the site, in English; see `localPath`. */
export const gamePath = (slug: string) => `/g/${slug}/`;
