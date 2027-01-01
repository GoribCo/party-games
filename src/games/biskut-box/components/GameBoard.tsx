import { Dices } from 'lucide-react';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { Game, Seat } from '../logic/types';
import { extent } from '../logic/board';
import { openLines, scores } from '../logic/engine';
import { MAX_CARD, playerStyle } from '../logic/constants';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { GameActions, QuitButton } from '@/games/shared/flow/GameActions';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { TEXTS } from '../texts';
import { Board } from './Board';
import { FlipCard } from './Card';
import { FlyingCookie, type Flight } from './FlyingCookie';
import { ScoreBar } from './ScoreBar';

interface GameBoardProps {
  game: Game;
  seats: Seat[];
  /** What the die will show, while it rolls. */
  rolling: number | null;
  onCard: () => void;
  onLine: (line: number) => void;
  onQuit: () => void;
}

export function GameBoard({ game, seats, rolling, onCard, onLine, onQuit }: GameBoardProps) {
  const { s, fill, count } = useGameTexts(TEXTS);
  const rootRef = useRef<HTMLDivElement>(null);
  const boxesRef = useRef(game.boxes);
  const [flights, setFlights] = useState<Flight[]>([]);
  const land = useCallback((id: string) => setFlights((all) => all.filter((f) => f.id !== id)), []);

  // send every newly won cookie to its winner's score
  useLayoutEffect(() => {
    const before = boxesRef.current;
    boxesRef.current = game.boxes;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const won = game.boxes.flatMap((owner, box): Flight[] => {
      if (owner === null || before[box] !== null) return [];
      const from = rootRef.current?.querySelector(`[data-box="${box}"]`)?.getBoundingClientRect();
      const to = rootRef.current?.querySelector(`[data-score="${owner}"]`)?.getBoundingClientRect();
      return from && to ? [{ id: `${box}`, from, to }] : [];
    });
    if (won.length) setFlights((all) => [...all, ...won]);
  }, [game.boxes]);

  const quit = () => {
    if (window.confirm(s.quitAsk)) onQuit();
  };

  const seat = seats[game.turn];
  const human = seat.kind === 'human';
  const over = game.phase === 'over';
  const drawing = game.phase === 'draw';
  const tooBig = game.phase === 'toobig';
  const open = openLines(game).length;
  const [width, height] = extent(game);
  // without cards, somebody who has closed a box draws another line
  const again = game.turnWon > 0 && game.lines[game.turnLines[0]] === game.turn;
  const message = over
    ? s.gone
    : tooBig
      ? fill(open === 1 ? s.tooBig.one : s.tooBig.many, { card: game.card!, n: open })
      : drawing
        ? !human
          ? game.die
            ? s.rolling
            : s.drawing
          : game.die
            ? s.startDie
            : open < MAX_CARD
              ? count(s.only, open)
              : s.flip
        : game.cards || !again
          ? count(s.draw, game.linesLeft)
          : s.goAgain;

  return (
    <div ref={rootRef} className="flex min-h-(--screen) flex-col bg-paper">
      <GameActions>
        <QuitButton onClick={quit} />
      </GameActions>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-3 py-3">
        <ScoreBar seats={seats} scores={scores(game)} active={over ? null : game.turn} />

        <div
          className={`play-area ${!game.cards ? 'without-cards' : game.die ? 'with-die' : ''} flex flex-1 flex-col items-center justify-evenly gap-3`}
        >
          <div
            className="board-box"
            style={{ '--ratio': (width * 20 + 14) / (height * 20 + 14) } as React.CSSProperties}
          >
            <Board game={game} canPlay={human && game.phase === 'lines'} onLine={onLine} />
          </div>

          <div className="flex flex-col items-center gap-2" style={{ width: 'var(--side)' }}>
            <p aria-live="polite" className="text-center text-ink">
              <span
                className="block max-w-full truncate font-display text-2xl font-bold"
                style={{ color: over ? undefined : playerStyle(game.turn).name }}
              >
                {over ? s.over : fill(s.turn, { name: seat.name })}
              </span>
              <span className={`block text-sm font-bold ${tooBig ? 'text-warn' : 'text-accent'}`}>{message}</span>
            </p>
            {/* the turn changes with every card, so each turn starts with a fresh one on the deck */}
            {game.die && !over && (
              <div className="flex w-full max-w-xs items-center gap-3">
                <DiceRollAnimation
                  rolling={rolling !== null}
                  value={(rolling ?? game.card ?? 6) as DiceFace}
                  size={48}
                />
                <Button onClick={onCard} disabled={!drawing || !human || rolling !== null} wide>
                  <Dices className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.roll}
                </Button>
              </div>
            )}
            {game.cards && !game.die && (
              <FlipCard
                key={game.turn}
                value={game.card}
                canFlip={drawing && human}
                onFlip={onCard}
                label={game.card === null ? s.flip : fill(s.card, { n: game.card })}
                stack
                className={`w-(--card) ${drawing && human ? 'card-ready' : ''} ${tooBig ? 'card-refused' : ''}`}
              />
            )}
            <span className="mt-2 flex h-3 gap-1.5" aria-hidden="true">
              {Array.from(
                { length: over || drawing || !game.cards ? 0 : game.turnLines.length + game.linesLeft },
                (_, i) => (
                  <span
                    key={i}
                    className={`h-3 w-3 rounded-full border-2 border-accent ${i < game.turnLines.length ? 'bg-accent' : ''}`}
                  />
                )
              )}
            </span>
          </div>
        </div>
      </main>

      {flights.map((f) => (
        <FlyingCookie key={f.id} flight={f} onDone={land} />
      ))}
    </div>
  );
}
