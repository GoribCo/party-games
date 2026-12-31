# New games: plan

The games come from the short videos listed in `party-games-reels.csv`. The numbers in "Videos" are its `no` column.
45 different videos show 17 games: 2 are already on the site and get new ways to play, 15 are new.
What is done and what comes next is in [new-games-tasks.md](new-games-tasks.md).

## Rules for every game

**The game**

- One phone for everyone: either all watch it, or it is handed over in secret (`shared/PassPhone`).
- One game is one card on the homepage. Its variations are "Ways to play" in Game Setup.
- Two or more people. The computer plays only where that is useful.
- Every game ends. No rule may allow an endless game; a test plays many random games to the end.
- Own drawings, names and card design. No UNO name, logo or card design.

**The code**

- Rules live in `logic/engine.ts`: plain TypeScript, no React, no change to the object passed in, and chance passed
  in as `random` so that tests can repeat it. An illegal move returns the same game.
- Screens live in `components/`, texts in `texts.ts`, the description in `info.ts`.
- Use the shared parts first. Something needed by a second game moves to `src/games/shared/`.
- All five languages (English, Bangla, Spanish, Portuguese, Hindi) from the start.
- Buttons are real buttons with a name for screen readers, colour is never the only sign, and reduced motion is respected.

**Done means**

1. `pnpm check` and `pnpm build` pass, with tests for each way to play.
2. A whole game was played in the browser for each way to play.
3. No scrolling on the board at 375×667, 390×844, 844×390 and on a computer; light and dark; all five languages.
4. The cover pictures are made with `art/render.mjs`.
5. The task list is updated.

Not covered by these checks, and still to be done by a person: a real phone, and a native speaker for each language.

## The games, in order

| # | Game | Videos | Type | Ways to play | Main work |
|---|---|---|---|---|---|
| 1 | Poison Candy | 31, 33 | Bluff | Secret poison; Nobody knows | Hand-over, choosing in secret |
| 2 | Swap Sides | 5, 42, 43, 44 | Strategy | Line; V; Three rows; Star | Boards as points and links; no player may get stuck |
| 3 | Lucky Ludu: number cards | 2, 4, 7, 8, 10–13, 15, 17, 22, 23, 25, 34, 35, 39 | Luck | Number cards; Face-down cards; Own secret number | New ways to play in the existing game |
| 4 | Push | 6, 20, 27, 38 | Dice luck | Dice (1–6); Cards (1–10) | Sliding animation |
| 5 | Find in Order | 26, 37 | Memory | Start again; Keep what you found; All together | Face-down cards, start again after a mistake |
| 6 | Guess My Number | 21 | Logic | 3 digits; 4 digits | Hand-over, number pad, notes of earlier guesses |
| 7 | Number Tic-Tac-Toe | 36, 40 | Luck | Numbers; Colours and numbers; each with one card or a choice of two | Draws, full boards |
| 8 | Empty Your Hand | 16, 29, 32 | Luck | Draw on a miss; No drawing | Limit on hand size, so the game ends |
| 9 | Biskut Box: new boards | 19, 45 | Strategy | Triangles; Lines without cards | New ways to play in the existing game |
| 10 | Remember the Pictures | 14 | Memory | 6 or 9 pictures; 5, 10 or 15 seconds | Choosing the pictures instead of drawing them |
| 11 | Number Hunt | 28 | Speed | Fill the grid; Against the clock | Turns on one phone |
| 12 | Ink Fold | 41 | Aim | 3 or 5 figures | Touch drawing, mirrored hit |
| 13 | Send Across | 3 | Luck | One die; Choose one of two dice; 6 or 8 discs | A limit of rolls, so the game ends |
| 14 | Spiral Race | 9 | Luck | Short; Long board | Board drawing |
| 15 | Connect the Numbers | 30 | Strategy | Most pairs; Last one left; 6, 8 or 10 pairs | Drawing with a finger, crossing lines, zoom |
| 16 | Draw and Remember | 24 | Drawing | Remember your own; Guess the others; 8, 12 or 16 words | Word list in five languages; people judge |
| 17 | Guess the Word | 1, 18 | Words | The phone chooses; Players choose for each other | Letters and word length differ by language |

The last three were the hardest to make good on one phone. Each started with a small trial before the full game.

Swap Sides differs from the videos on purpose. There, pieces can also move back, and two careful players then block
each other for ever. Here a piece goes to the next empty place, over any pieces in between, and never back.

These also differ from the videos, for the same reason or to suit one phone:

- **Push**: a player pushes twice in a turn (once in the very first turn), and a pair pushed two steps is off the board. With
  one push the pairs go back and forth, and hardly any game ends.
- **Find in Order**: "Keep what you found" is new, for children and larger groups.
- **Number Tic-Tac-Toe**: a player can also choose one of two cards, so that there is something to decide. Whoever starts has
  the better chance, so the start changes with every new game.
- **Empty Your Hand**: nobody holds more than 12 cards.
- **Remember the Pictures**: the players choose from 12 pictures instead of drawing them, so the phone can count the points.
- **Number Hunt**: whoever looks for a number first has four squares already, because the other one starts to fill at once.
  "Against the clock" is new, for one to six players.
- **Ink Fold**: both players always get the same number of drops. After 12 drops each, more figures left wins.
- **Send Across**: whoever starts has one disc more, which makes up for the first roll and rules out a draw. After 15 rolls
  each, fewer discs wins; without that limit some games take more than 200 rolls.
- **Spiral Race**: a round is always finished, so everybody rolls equally often and several players can win together.
- **Connect the Numbers**: a small magnifying glass shows what is under the finger. Lifting the finger early is no mistake.
- **Draw and Remember**: a drawing that is guessed is a point for the artist too, so that nobody draws badly on purpose.
- **Guess the Word**: a letter in Bangla and Hindi is a consonant with its vowel sign, so words are short. The right consonant with
  another sign has a mark of its own, and a hint shows a letter for the price of one try. The phone does not check spelling.

Videos 1–45 are done and lie in `docs/sample-games/processed/`. New ones are in `docs/sample-games/reels/`: once a video is sorted into this table, it moves to `processed/` and its path in the CSV changes with it.
