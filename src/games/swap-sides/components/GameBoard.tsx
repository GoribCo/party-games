import { Message } from '../../shared/BoardParts';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { ResultButtons } from '../../shared/ResultButtons';
import { useGameTexts } from '../../shared/texts';
import { across, isOver, other, piecesOn, winnerOf, type Game, type Move, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { Board } from './Board';

interface GameBoardProps {
  game: Game;
  names: string[];
  /** The side the computer plays, if any. */
  computer: Player | null;
  onMove: (move: Move) => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, names, computer, onMove, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const over = isOver(game);
  const winner = over ? winnerOf(game) : null;
  const thinking = !over && game.turn === computer;
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
  };
  const news = over
    ? winner === null
      ? s.drawText
      : across(game, winner) === piecesOn(game.board)
        ? s.allAcross
        : s.closer
    : game.skipped
      ? fill(s.skipped, { name: names[other(game.turn)] })
      : thinking
        ? s.thinking
        : s.howTo;

  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling; on a phone held sideways the board is on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[14rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
        <ul className="grid grid-cols-2 gap-1.5 sideways:grid-cols-1">
          {([0, 1] as Player[]).map((p) => {
            const active = over ? winner === p : game.turn === p;
            return (
              <li
                key={p}
                aria-current={active || undefined}
                className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 sideways:py-1 ${active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
              >
                <span className={`swap-mark swap-piece-${p}`} style={{ '--piece': PLAYER_COLORS[p] } as React.CSSProperties}>
                  <i />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-bold">{names[p]}</span>
                <span className="text-sm font-extrabold tabular-nums" aria-label={fill(s.acrossN, { n: across(game, p), total: piecesOn(game.board) })}>
                  {num(across(game, p))}/{num(piecesOn(game.board))}
                </span>
              </li>
            );
          })}
        </ul>
        <Message title={!over ? fill(s.turn, { name: names[game.turn] }) : winner === null ? s.draw : fill(s.wins, { name: names[winner] })} warn={!over && game.skipped}>
          {news}
        </Message>
        <Board game={game} names={names} onMove={thinking ? undefined : onMove} />
        {over ? (
          <div className="w-full max-w-md justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          // as high as the buttons that come here at the end, so the board keeps its size
          <p className="grid min-h-14 place-items-center text-center text-sm font-semibold text-dim sideways:min-h-26">{s.goal}</p>
        )}
      </div>
    </div>
  );
}
