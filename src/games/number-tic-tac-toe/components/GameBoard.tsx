import { Layers2 } from 'lucide-react';
import { Message } from '../../shared/BoardParts';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { NumberCard } from '../../shared/NumberCard';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { ResultButtons } from '../../shared/ResultButtons';
import { SUITS, SuitMark } from '../../shared/suits';
import { useGameTexts } from '../../shared/texts';
import { boardsWon, isMany, isOver, openSquares, winnerOf, type Game, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { Squares, suitOf } from './Squares';

interface GameBoardProps {
  game: Game;
  names: string[];
  onDraw: () => void;
  onTake: (square: number) => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, names, onDraw, onTake, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const over = isOver(game);
  const winner = winnerOf(game);
  const three = isMany(game.board);
  const nine = game.board === 'nine';
  const choosing = openSquares(game).length > 1;
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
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
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling; on a phone held sideways the board is on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
        <ul className="grid grid-cols-2 gap-1.5 sideways:grid-cols-1">
          {names.map((name, p) => {
            const active = over ? winner === p : game.turn === p;
            return (
              <li key={p} aria-current={active || undefined} className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 sideways:py-1 ${active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-white" style={{ background: PLAYER_COLORS[p] }}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
                    {p === 0 ? <circle cx="12" cy="12" r="8" /> : <path d="m5 5 14 14M19 5 5 19" />}
                  </svg>
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-bold">{name}</span>
                {three && (
                  <span className="text-sm font-extrabold tabular-nums" aria-label={count(s.boardsWon, boardsWon(game, p as Player))}>
                    {num(boardsWon(game, p as Player))}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <Message title={!over ? fill(s.turn, { name: names[game.turn] }) : winner === null ? s.draw : fill(s.wins, { name: names[winner] })}>{news}</Message>
        <Squares game={game} names={names} onTake={choosing ? onTake : undefined} />
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center justify-center gap-3 justify-self-center">
            {shown.map((square) => {
              const suit = suitOf(game, square);
              const card = <NumberCard value={game.numbers[square]} color={suit === null ? '#17203a' : SUITS[suit].color} mark={suit === null ? undefined : <SuitMark suit={suit} />} />;
              return choosing && !three ? (
                <button key={square} onClick={() => onTake(square)} aria-label={fill(s.take, { card: cardName(square) })} className="rounded-xl transition active:scale-95">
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
                onClick={onDraw}
                className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-4 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60 sideways:py-3"
                style={{ background: PLAYER_COLORS[game.turn] }}
              >
                <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {game.choice === 1 || game.deck.length === 1 ? s.drawOne : s.drawTwo}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
