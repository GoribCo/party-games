import { BOARD_AREA, BOARD_SCREEN, Message } from './BoardParts';
import { Confetti } from '../results/Confetti';
import { GameFrame } from '../flow/GameFrame';
import { PlayerList } from './PlayerList';
import { ResultButtons } from '../results/ResultButtons';

interface BoardLayoutProps {
  names: string[];
  /** Whose turn it is, or who has won. */
  active: number | null;
  value: (player: number) => string;
  valueLabel: (player: number) => string;
  title: string;
  news: React.ReactNode;
  warn?: boolean;
  over: boolean;
  /** False when only the computer has won. */
  joy?: boolean;
  /** The board. */
  children: React.ReactNode;
  /** What the player can do now, under the board. At the end the two result buttons take its place. */
  action: React.ReactNode;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

/** The usual screen of a game: everybody's points, what to do, the board, and a button under it. Nothing scrolls. */
export function BoardLayout({
  names,
  active,
  value,
  valueLabel,
  title,
  news,
  warn,
  over,
  joy = true,
  children,
  action,
  onAgain,
  onHome,
  onQuit,
}: BoardLayoutProps) {
  return (
    <GameFrame over={over} onQuit={onQuit}>
      {over && joy && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList names={names} active={active} value={value} valueLabel={valueLabel} />
        <Message title={title} warn={warn}>
          {news}
        </Message>
        <div className={BOARD_AREA}>{children}</div>
        <div className="grid min-h-20 w-full place-items-center sideways:min-h-14">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : (
            action
          )}
        </div>
      </div>
    </GameFrame>
  );
}
