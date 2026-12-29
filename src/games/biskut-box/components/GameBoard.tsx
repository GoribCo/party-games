import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { Game, Seat } from '../logic/types';
import { openLines, scores } from '../logic/engine';
import { MAX_CARD, playerStyle } from '../logic/constants';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { Board } from './Board';
import { FlipCard } from './Card';
import { FlyingCookie, type Flight } from './FlyingCookie';
import { MuteButton } from './HomeScreen';
import { ScoreBar } from './ScoreBar';

interface GameBoardProps {
  game: Game;
  seats: Seat[];
  muted: boolean;
  onToggleMute: () => void;
  onCard: () => void;
  onLine: (line: number) => void;
  onQuit: () => void;
}

export function GameBoard({ game, seats, muted, onToggleMute, onCard, onLine, onQuit }: GameBoardProps) {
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
    if (window.confirm('Quit this game?')) onQuit();
  };

  const seat = seats[game.turn];
  const human = seat.kind === 'human';
  const over = game.phase === 'over';
  const drawing = game.phase === 'draw';
  const tooBig = game.phase === 'toobig';
  const count = (n: number) => `${n} ${n === 1 ? 'line' : 'lines'}`;
  const open = openLines(game).length;
  const message = over
    ? 'All the cookies are gone!'
    : tooBig
      ? `${game.card} is too big! Only ${count(open)} left`
      : drawing
        ? !human
          ? 'Drawing a card…'
          : open < MAX_CARD
            ? `Flip a card: ${open === 1 ? 'only a 1' : `${open} or less`} counts`
            : 'Flip the card'
        : `Draw ${count(game.linesLeft)}`;

  return (
    <div ref={rootRef} className="flex min-h-(--screen) flex-col bg-linear-to-b from-felt-800 via-felt-900 to-felt-950">
      <GameActions>
        <MuteButton muted={muted} onToggle={onToggleMute} />
        <QuitButton onClick={quit} />
      </GameActions>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-3 py-3">
        <ScoreBar seats={seats} scores={scores(game)} active={over ? null : game.turn} />

        <div className="play-area flex flex-1 flex-col items-center justify-evenly gap-3">
          <div className="board-box" style={{ '--ratio': (game.cols * 20 + 14) / (game.rows * 20 + 14) } as React.CSSProperties}>
            <Board game={game} canPlay={human && game.phase === 'lines'} onLine={onLine} />
          </div>

          <div className="flex flex-col items-center gap-2" style={{ width: 'var(--side)' }}>
            <p aria-live="polite" className="text-center text-white">
              <span
                className="block max-w-full truncate font-display text-2xl font-bold"
                style={{ color: over ? undefined : playerStyle(game.turn).name }}
              >
                {over ? 'Game over' : `${seat.name}'s turn`}
              </span>
              <span className={`block text-sm font-bold ${tooBig ? 'text-lucky-200' : 'text-gold-200'}`}>{message}</span>
            </p>
            {/* the turn changes with every card, so each turn starts with a fresh one on the deck */}
            <FlipCard
              key={game.turn}
              value={game.card}
              canFlip={drawing && human}
              onFlip={onCard}
              label={game.card === null ? 'Flip a card' : `Card ${game.card}`}
              stack
              className={`w-(--card) ${drawing && human ? 'card-ready' : ''} ${tooBig ? 'card-refused' : ''}`}
            />
            <span className="mt-2 flex h-3 gap-1.5" aria-hidden="true">
              {Array.from({ length: over || drawing ? 0 : game.turnLines.length + game.linesLeft }, (_, i) => (
                <span
                  key={i}
                  className={`h-3 w-3 rounded-full border-2 border-gold-300 ${i < game.turnLines.length ? 'bg-gold-300' : ''}`}
                />
              ))}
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
