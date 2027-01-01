# New games: plan

The games come from the short videos listed in `party-games-reels.csv`. The numbers in "Videos" are its `no` column.
Videos 1–45 gave games 1–17. Videos 46–96 (without 94) gave 18–33: 12 new games, and new ways to
play for 4 games that were already on the site. All of them are built.
Videos 94 and 97–188 give 34–56: 15 new games, and new ways to play for 8 games. They were watched in the browser, not downloaded;
what was seen is in [sample-games/reel-notes.csv](sample-games/reel-notes.csv).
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
| 18 | Before and After | 49, 50, 89 | Luck, numbers | One before and one after; 6 or 9 numbers | Two places can fit one card, so the player chooses |
| 19 | Dice Rows | 88, 92 | Dice, strategy | Three in a row; Round–square–round | The die gives the column, points for every row |
| 20 | Color It | 77, 79, 85 | Dice luck, counting | Kites (one die); Caterpillars (difference of two dice); Lines (cards) | Three boards with one set of rules |
| 21 | Make Ten | 57 | Numbers | In turn; Against the clock | Making boards that are fair and have enough tens |
| 22 | Make Seven | 93 | Cards, numbers | Plus only; Plus and minus | Hand of cards in secret, hand-over |
| 23 | Plus or Minus | 95 | Cards, numbers | Numbers 1–6; Numbers 1–9 | Choosing between plus and minus |
| 24 | Bingo | 51 | Luck | You call; Cards call | Two to four boards on one phone, equal chances |
| 25 | Butterflies | 68 | Dice luck | 9 or 15 butterflies | Equal chances for whoever starts |
| 26 | Six Lanes | 86 | Dice luck | One or two dice; 3, 4 or 5 steps to the star | A full lane must not waste too many rolls |
| 27 | Round Jump | 52 | Strategy | Two players; One against the computer | Jumping rules, limit of moves, a computer player |
| 28 | Match the Dots | 74, 83, 87 | For small children | Same colour; Count the dots; Copy the shape | Drawing with a finger, colour never the only sign |
| 29 | Swap Sides: new boards | 47, 59, 60 | Strategy | Circle; Ladders (4 pieces each); Corridor | Boards must pass the test that nobody gets stuck |
| 30 | Number Tic-Tac-Toe: three boards | 84 | Luck, strategy | Three boards, cards 1–9 | The card gives the column; two boards win |
| 31 | Spiral Race: new roads | 65, 75 | Luck | Next same number; Meet at the key | New roads beside the spiral |
| 32 | Number Hunt: cards | 46 | Speed | Fill until the card comes | Turning cards while the other one fills |
| 33 | Word Ladder | 58, 69 | Words | Together; In turn | Word lists in five languages |
| 34 | Number Tower | 99, 154, 158, 175, 184 | Luck, numbers | Down from 100; Up and down; each with two dice or cards | Two towers side by side |
| 35 | Color Numbers | 105, 109, 146 | Luck | Two colors, 2–6; Two colors, 1–9; Face-down cards in four colors | Color never the only sign |
| 36 | Take the Row | 107 | Cards | 1–4 in four colors | Open hands or hand-over; a limit, so the game ends |
| 37 | Twelve | 108 | Dice, numbers | Numbers 1–12 with two dice | How the 1 is reached; not too many empty rolls |
| 38 | Sliding Numbers | 110 | Puzzle | 3×3; 4×4 | Only puzzles that can be solved |
| 39 | Color Code | 94, 103, 114, 115, 120, 127, 179, 188 | For small children | Arrows; Raindrops; Color numbers; Table; Shapes | One set of rules for five kinds of tasks |
| 40 | The Witch | 130 | Cards | Two to four players | Hands in secret, hand-over |
| 41 | Higher Card | 133, 145 | Luck | Two to four players | Equal cards; a limit of rounds |
| 42 | Bluff | 137 | Bluff | Two to four players | Hands in secret, doubting on one phone |
| 43 | Three Secret Cards | 142 | Cards, memory | 3 or 4 cards | What each player may see, when the end comes |
| 44 | Tug of War | 147, 161 | Dice luck | Short; Long road | Equal chances for whoever starts; a limit of rolls |
| 45 | Steal the Pile | 153 | Cards | Two to four players | Hands in secret |
| 46 | Go Fish | 152 | Cards | Two to four players | Asking on one phone |
| 47 | Domino Chain | 166 | Dice luck | 5 or 7 dominoes | Not too many empty rolls |
| 48 | Snowball Fight | 168 | Dice luck | 9 or 15 figures | Big figures need two hits |
| 49 | Color It: new sheets | 144, 165, 173, 174, 177, 181, 186 | Luck | Trees; Candies; Present; Circles | Four sheets with the rules of the others |
| 50 | Biskut Box: with a die | 171, 182 | Strategy, luck | Squares with a die; Small triangles | The die says how many lines |
| 51 | Lucky Ludu: more cards | 113, 149, 163, 185 | Luck | One number for all; Friends of ten | New ways to play in the existing game |
| 52 | Swap Sides: three more boards | 126, 160, 180 | Strategy | Hourglass; Two rectangles; Letter A | Boards must pass the test that nobody gets stuck |
| 53 | Dice Rows: two more ways | 101, 118 | Dice, strategy | Most marks; Two boards | A full column costs the turn |
| 54 | Number Tic-Tac-Toe: nine boards | 141 | Luck, strategy | Nine boards, cards 1–9 | Small boards on a phone |
| 55 | Empty Your Hand: called cards | 116 | Luck | One card is called for all | Several can finish at once |
| 56 | Make Seven: fives | 132 | Cards, numbers | Ten 5s, plus and minus | Same rules with 5 as the target |

15, 16 and 17 were the hardest to make good on one phone. Each started with a small trial before the full game.

Swap Sides differs from the videos on purpose. There, pieces can also move back, and two careful players then block
each other for ever. Here a piece goes to the next empty place, over any pieces in between, and never back.

These also differ from the videos, for the same reason or to suit one phone:

- **Push**: a player pushes twice in a turn (once in the very first turn), and a pair pushed two steps is off the board. With
  one push the pairs go back and forth, and hardly any game ends.
- **Find in Order**: "Keep what you found" is new, for children and larger groups. Against each other every turn is secret and the
  phone is handed over, so nobody learns from somebody else's turn. A team looks together.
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

### How 18–33 are played

The videos have no written rules, and only the pictures were read, not the sound. Where the pictures leave something open, it says so.

- **Before and After**: everybody has a column of numbers. Draw a card and put it one before or one after its neighbour: a 3 goes
  after the 2 or before the 4. No place left: the card is gone. The first full board wins.
- **Dice Rows**: the die gives the column, and the mark goes on the next free square there. Three in a row is a point. In the second
  way the player chooses the sign too, and round–square–round is a point (the video uses the letters O and S). A full column: roll again.
- **Color It**: kites have four parts, and the die says how many to color. Whoever colors the last part of a kite gets it, because
  counting parts was decided by the dice alone; most kites wins. Caterpillars are colored by the difference of two dice, lines by the
  number on a card; there the first full board wins, and at the end of the lines the card must fit exactly.
- **Make Ten**: two or three numbers that touch and make 10 together give a point each and are gone. In turn, everybody has equally many
  turns, because whoever started won twice as often. Against the clock, everybody has a minute and a board of their own.
- **Make Seven**: seven 7s lie open. Draw a card, then take a 7 for cards from your hand that make 7. With six cards one has to go. For
  two, the first with four 7s wins; for three or four, most 7s.
- **Plus or Minus**: draw two cards and cross out their sum or their difference. The first to cross out every number wins.
- **Bingo**: numbers 1–25. A called number is crossed out on every board; the first with five full lines wins. The players call in
  turn, or cards do. In the video the boards are secret. On one phone they are open, and handing it over for every number would take
  too long.
- **Butterflies**: each has two numbers. Roll both dice and take the matching butterfly; two equal dice take any one. Most butterflies
  wins. The order goes there and back (1, 2, 3, 3, 2, 1), otherwise whoever starts has the better chances.
- **Six Lanes**: roll a die and go one step in that lane. Who fills their half first takes its star, and three stars win; playing for all
  six ended in a draw three times out of four. The first player starts with one roll, then everybody has two, which makes it even. The
  video has coins; stars look less like playing for money.
- **Round Jump**: eight places in a circle and one in the middle, four pieces each. Move to a free neighbor, or jump straight over a
  piece of the other player in the middle and take it. The computer tried the starts and the jumps: with all pieces of one color side by
  side, one side nearly always wins, so the colors take turns around the circle. After 40 moves more pieces win.
- **Match the Dots**: join paint with a thing in the same color, join a number with as many dots, or copy a figure. Every color has a
  small sign too. Lines may cross, and nobody loses.
- **Swap Sides, Circle, Ladders and Corridor**: same rules as before. On the edges pieces only move out of their own side and deeper into
  the other one; sliding to and fro there would block for ever. For the same reason the circle has no line up and down through its middle,
  and the corridor has two side loops instead of two dead ends.
- **Number Tic-Tac-Toe, three boards**: cards 1–3 are the columns of the first board, 4–6 of the second, 7–9 of the third. There is a card
  for every square, so a card always has a free one. A won board is closed.
- **Spiral Race, next number**: roll, and go to the next field with that number; if it does not come any more, into the middle. **The key**:
  two start at the two ends, fields have one to four parts, the die says how many parts to color, and the first at the key wins.
- **Number Hunt, cards**: one fills squares while the other turns cards, until a certain card comes. Which card is not clear from the
  video; here it is a new number each time, shown at the top. Every number is on two of 20 cards, so it takes seven cards on average.
- **Word Ladder**: from one word to another, one letter at a time, and every step is a word. Tap a letter, and the phone offers the ones
  that make another word there, so nobody types and nobody argues about a word. In Bangla and Hindi a letter with its vowel sign counts
  as one, and words have two of them. Each language has its own list of 228 to 434 everyday words, all joined with each other.

### How 34–56 are played

Again only the pictures were read. Where they leave something open, the choice made here is written down.

- **Number Tower**: every floor adds or takes away a number, and everybody has equally many floors. Down from 100: always take away,
  lowest number wins. Up and down: plus and minus take turns, highest number wins, and the number may go below zero.
- **Color Numbers**: draw a card and cross out that number in that color, if it is yours. Face-down cards: put the card at its place and
  go on with the card that lay there.
- **Take the Row**: a 2 of every color lies open. Put a 1, 3 or 4 beside it from your hand; whoever completes 1–4 takes the four cards.
- **Twelve**: with two dice, cross out both numbers or their sum. That is how the 1 is reached.
- **Sliding Numbers**: slide the numbers into order. Alone, or everybody solves the same puzzle; fewest moves wins.
- **Color Code**: a key at the top gives the rule, and one task after another is solved by tapping. A mistake costs nothing.
- **The Witch**: throw away pairs, draw a card from the next player, and whoever is left with the witch loses.
- **Higher Card**: everybody turns a card, the highest takes all. Equal cards: one more each.
- **Bluff**: put one to three cards face down and say a number. The next player believes it or turns them over; whoever was wrong takes the pile.
- **Three Secret Cards**: draw a card, then swap it with one of yours or throw it away. The highest total wins.
- **Tug of War**: one candy in the middle of a road. The die says how far it moves toward you; the first to have it at the own end wins.
- **Steal the Pile**: take a card with the same number from the table, or the whole pile of another player if its top card matches.
- **Go Fish**: ask somebody for a number you hold. They give all of them, or you draw. Sets are laid down.
- **Domino Chain**: roll two dice. If one shows the number at the end of the chain, the domino is added.
- **Snowball Fight**: the die says how many snowballs you throw. Small snowmen need one hit, big ones two. The video has soldiers and
  tanks; snowmen suit a game for children better.

How they were built, where the videos or the lines above left a choice open:
- **Twelve** ends with a full board or after 12 rounds; most wins. **Tug of War**: the candy starts two steps nearer the second player, because
  whoever starts has an advantage; at most 40 rolls. **Domino Chain**: two tries in a turn. **Snowball Fight**: every third snowman is big and
  needs two snowballs of the same turn.
- **Color Numbers**: for two; a card counts for whoever owns its color, no matter who drew it. "Bring every card to its place" is for two to four.
- **Take the Row**: three cards in hand, two rounds of every color, and one card may be changed if none fits. **Steal the Pile**: 1 to 8, four of
  each; the largest pile that matches is taken before the table. Both can be played with open or secret hands.
- **The Witch**: 7, 9 or 11 pairs for two, three or four. **Bluff**: the same number is said until somebody turns the pile over. **Three Secret
  Cards**: nobody sees their own cards. **Go Fish**: sets of four, with 6, 7 or 8 numbers. **Sliding Numbers**: the second player gets the mirrored puzzle.
- **Biskut Box**: near the end the die gives the lines that are left. Small triangles share no lines.
- **Lucky Ludu**: "Go on while it fits" is what "Face-down cards" and "Classic" with one row already are, so it became part of Friends of ten.
- **Swap Sides**: the bridge between the two rectangles needs two places; with one, whoever starts nearly always loses.
- **Dice Rows**: for most marks everybody rolls equally often and the order turns round after every round, otherwise whoever starts wins too often.
  Two boards are only for two players: with four, half of the games end without a winner.
- **Number Tic-Tac-Toe**, nine boards: five boards win; a board with three in a row is closed.
- **Empty Your Hand**, called cards: numbers 1 to 9, each is called once. **Make Seven**, fives: six of the ten fives win for two players.

### Videos that need no new work

| Already on the site as | Videos |
|---|---|
| Lucky Ludu | 48, 62, 64, 66, 70, 71, 73, 76, 78, 80, 82, 90, 100, 106, 122, 124, 131, 136, 138, 139, 140, 148, 150, 151, 155, 156, 157, 164, 178, 187, 191, 210, 225 |
| Find in Order | 63, 81, 121 |
| Spiral Race | 61, 91, 123, 195, 214 |
| Guess the Word | 55, 96 |
| Poison Candy | 54 |
| Draw and Remember | 53 |
| Connect the Numbers | 56 |
| Number Tic-Tac-Toe | 97, 125, 134, 176, 198, 213 |
| Biskut Box | 102, 208, 228 |
| Make Seven | 111, 119 |
| Word Ladder | 112 |
| Match the Dots | 117, 204, 205, 206, 209, 230 |
| Six Lanes | 128, 169, 226, 233 |
| Swap Sides | 129, 162, 189, 224 |
| Plus or Minus | 135, 229 |
| Before and After | 159 |
| Number Hunt | 167, 170, 183 |
| Color It | 193, 211, 219 |
| Color Code | 207 |

Video 70 plays with two dice and the numbers 2–12. That is left out: one player needs about 60 rolls for it.

Not planned: 67 (crosses on a grid; the video stops before it shows how to win), 72 (a single riddle, not a game), 98 (an exercise with
bottle caps for both hands), and 104, 143, 172, 220, 221, 227 and 235
(not games).

Videos 1–93, 95 and 96 are done and lie in `docs/sample-games/processed/`. A video in `docs/sample-games/reels/` moves there once it is
sorted into this table, and its path in the CSV changes with it.

### Found in videos 189–235, not built yet

These are candidates. They get a number in the table of games once it is decided to build them.

| Candidate | Videos | Kind |
|---|---|---|
| L-Game | 192 | New, strategy |
| Black Hole | 222 | New, strategy |
| Triangles from free dots | 217 | New, strategy |
| Circle the Dots | 223 | New, dice |
| Star Rows | 203 | New, dice |
| Spider Web | 197 | New, dice |
| Maze Race | 196 | New, dice |
| Secret Code: lay the four digits | 202 | New, cards |
| Countdown | 194 | New, cards |
| Odd and Even | 215 | New, cards |
| Matching Sides | 232 | New, puzzle |
| Left or Right | 231 | New, speed |
| Sliding Numbers: colors, shapes, red disc | 199, 200, 216, 234 | New ways |
| Swap Sides: two more boards | 212, 218 | New boards |
| Spiral Race: two number roads to a star | 190 | New way |
| Color It: dice must land in the box | 201 | New way |

### When more reels are added

1. Add every new post to the end of `party-games-reels.csv` with the next `no` and the status `pending`. The `reel_id` shows whether a
   post is already there.
2. Watch it and write one line in `docs/sample-games/reel-notes.csv`: what happens, and what stays unsure. Set the status to `viewed`.
   With status `downloaded`, the file is on this computer as well.
3. Compare the notes with the games on the site. Add the number to "Videos that need no new work", or to a new row in the table of games.
4. Add the new game or way to play to `new-games-tasks.md`, numbered on from the last one.
