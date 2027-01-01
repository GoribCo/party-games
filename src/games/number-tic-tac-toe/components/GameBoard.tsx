import { Layers2 } from 'lucide-react';
import { BOARD_SCREEN_NARROW, Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { SUITS, SuitMark } from '@/games/shared/cards/suits';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import {
  boardsWon,
  claim,
  draw,
  isMany,
  isOver,
  newGame,
  openSquares,
  winnerOf,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../number-tic-tac-toe.css';
import { Squares, suitOf } from './Squares';

/** How long a single card is seen before it goes to its square. */
const SHOW_MS = 700;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(
    () => newGame(config, first as Player),
    (g) => (isOver(g) ? oneOrNobody(winnerOf(g)) : null), // a card that is out may be about to land by itself
    (g) => g.drawn.length === 0
  );
  const { run } = useDelay();
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const over = isOver(game);
  const winner = winnerOf(game);
  const three = isMany(game.board);
  const nine = game.board === 'nine';
  const choosing = openSquares(game).length > 1;

  const take = (before: Game, square: number) => {
    const next = claim(before, square);
    playSound(
      !isOver(next)
        ? next.lines.length > before.lines.length
          ? 'good'
          : 'tap'
        : winnerOf(next) === null
          ? 'bad'
          : 'win'
    );
    vibrate(25);
    setGame(next);
  };
  const drawCards = () => {
    const next = draw(game);
    if (next === game) return;
    playSound('paper');
    setGame(next);
    // one square needs no choice
    const open = openSquares(next);
    if (open.length === 1) run(() => take(next, open[0]), SHOW_MS);
  };

  const cardName = (square: number) => {
    const suit = suitOf(game, square);
    return suit === null ? num(game.numbers[square]) : `${s.colors[suit]} ${num(game.numbers[square])}`;
  };
  const news = over
    ? winner === null
      ? three
        ? s.drawThree
        : s.drawText
      : !three
        ? s.threeInRow
        : boardsWon(game, winner) > 1
          ? nine
            ? s.moreBoards
            : s.twoBoards
          : s.moreBoards
    : choosing
      ? three
        ? nine
          ? s.chooseBoard
          : s.chooseColumn
        : s.chooseText
      : game.last
        ? fill(s.took, { name: names[game.last.player], card: cardName(game.last.square) })
        : three
          ? nine
            ? s.startNine
            : s.startThree
          : s.start;
  // the cards of this turn, or the latest one
  const shown = game.drawn.length > 0 ? game.drawn : game.last ? [game.last.square] : [];

  return (
    <GameFrame onQuit={onQuit}>
      {winner !== null && <Confetti />}
      <div className={BOARD_SCREEN_NARROW}>
        <ul className="grid grid-cols-2 gap-1.5 sideways:grid-cols-1">
          {names.map((name, p) => {
            const active = over ? winner === p : game.turn === p;
            return (
              <li
                key={p}
                aria-current={active || undefined}
                className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 sideways:py-1 ${active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
              >
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-white"
                  style={{ background: PLAYER_COLORS[p] }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {p === 0 ? <circle cx="12" cy="12" r="8" /> : <path d="m5 5 14 14M19 5 5 19" />}
                  </svg>
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-bold">{name}</span>
                {three && (
                  <span
                    className="text-sm font-extrabold tabular-nums"
                    aria-label={count(s.boardsWon, boardsWon(game, p as Player))}
                  >
                    {num(boardsWon(game, p as Player))}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <Message
          title={
            !over
              ? fill(s.turn, { name: names[game.turn] })
              : winner === null
                ? s.draw
                : fill(s.wins, { name: names[winner] })
          }
        >
          {news}
        </Message>
        <Squares game={game} names={names} onTake={choosing ? (square) => take(game, square) : undefined} />
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center justify-center gap-3 justify-self-center">
            {shown.map((square) => {
              const suit = suitOf(game, square);
              const card = (
                <NumberCard
                  value={game.numbers[square]}
                  color={suit === null ? '#17203a' : SUITS[suit].color}
                  mark={suit === null ? undefined : <SuitMark suit={suit} />}
                />
              );
              return choosing && !three ? (
                <button
                  key={square}
                  onClick={() => take(game, square)}
                  aria-label={fill(s.take, { card: cardName(square) })}
                  className="rounded-xl transition active:scale-95"
                >
                  {card}
                </button>
              ) : (
                <span key={square}>{card}</span>
              );
            })}
            {shown.length === 0 && <NumberCard value={null} />}
            {!choosing && (
              <button
                disabled={game.drawn.length > 0}
                onClick={drawCards}
                className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-4 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60 sideways:py-3"
                style={{ background: PLAYER_COLORS[game.turn] }}
              >
                <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" />{' '}
                {game.choice === 1 || game.deck.length === 1 ? s.drawOne : s.drawTwo}
              </button>
            )}
          </div>
        )}
      </div>
    </GameFrame>
  );
}
