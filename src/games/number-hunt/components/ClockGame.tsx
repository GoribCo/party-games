import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, MAIN_BUTTON, Message } from '../../shared/BoardParts';
import { GameFrame } from '../../shared/GameFrame';
import type { PlayProps } from '../../shared/GameFlow';
import { PlayerList } from '../../shared/PlayerList';
import { ResultScreen } from '../../shared/ResultScreen';
import { playSound, vibrate } from '../../shared/sound';
import { useDelay } from '../../shared/useDelay';
import { useGameTexts } from '../../shared/texts';
import { find, newClock, startHunt, timeUp, type Clock } from '../logic/clock';
import { PENALTY, type GameConfig } from '../logic/config';
import { TEXTS } from '../texts';
import { NumberMap } from './NumberMap';

/** One after the other: as many numbers as possible before the time is over. */
export function ClockGame({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useState(() => newClock(names.length, first));
  const { phase, turn, scores } = game;
  // a tap can come at the very moment the time is over, so both start from the newest state
  const now = useRef(game);
  const change = (next: Clock) => {
    now.current = next;
    setGame(next);
  };
  const over = phase === 'over';

  if (over) {
    const most = Math.max(...scores);
    const order = scores.map((_, p) => p).sort((a, b) => scores[b] - scores[a]);
    return (
      <GameFrame over onQuit={onQuit}>
        <ResultScreen
          title={names.length === 1 ? s.finished : winTitle(order.filter((p) => scores[p] === most).map((p) => names[p]))}
          note={fill(s.inSeconds, { n: config.seconds })}
          names={names}
          rows={order.map((player) => ({ player, won: scores[player] === most, text: count(s.numbersN, scores[player]) }))}
          onAgain={onAgain}
          onHome={onHome}
        />
      </GameFrame>
    );
  }
  return (
    <GameFrame over={false} onQuit={onQuit}>
      {phase === 'ready' ? (
        <div className="mx-auto grid h-(--screen) max-w-md content-center gap-6 p-4 sideways:gap-3">
          <PlayerList names={names} active={turn} value={(p) => num(scores[p])} valueLabel={(p) => count(s.numbersN, scores[p])} />
          <Message title={fill(s.turn, { name: names[turn] })}>{fill(s.clockHow, { n: config.seconds, less: PENALTY })}</Message>
          <button onClick={() => change(startHunt(now.current))} className={MAIN_BUTTON}>
            <Play className="h-5 w-5" aria-hidden="true" /> {s.go}
          </button>
        </div>
      ) : (
        <Hunt
          key={turn}
          game={game}
          name={names[turn]}
          seconds={config.seconds}
          onNumber={(n) => {
            const next = find(now.current, n);
            const right = next !== now.current;
            change(next);
            return right;
          }}
          onTimeUp={() => {
            const next = timeUp(now.current);
            playSound(next.phase === 'over' ? 'win' : 'card');
            vibrate(200);
            change(next);
          }}
        />
      )}
    </GameFrame>
  );
}

interface HuntProps {
  game: Clock;
  name: string;
  seconds: number;
  /** True when it was the right number. */
  onNumber: (n: number) => boolean;
  onTimeUp: () => void;
}

function Hunt({ game, name, seconds, onNumber, onTimeUp }: HuntProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const [left, setLeft] = useState(seconds);
  const [wrong, setWrong] = useState<number | null>(null);
  const { run } = useDelay();
  useEffect(() => {
    if (left <= 0) return onTimeUp();
    const id = window.setInterval(() => setLeft((n) => n - 1), 1000);
    return () => window.clearInterval(id);
    // onTimeUp is new on every render, and must not start the second again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left <= 0]);

  const tap = (n: number) => {
    if (onNumber(n)) {
      playSound('good');
      return;
    }
    playSound('bad');
    vibrate([30, 60, 30]);
    setLeft((l) => l - PENALTY);
    setWrong(n);
    run(() => setWrong(null), 400);
  };

  return (
    <div className={`${BOARD_SCREEN} grid-rows-[auto_minmax(0,1fr)]!`}>
      <div className="flex items-center gap-3 sideways:flex-col sideways:justify-center sideways:self-center">
        <p className="min-w-0 flex-1 leading-tight sideways:w-full sideways:text-center">
          <span className="block truncate font-bold text-dim">{name}</span>
          <span className="font-display text-xl font-bold">{s.seek}</span>
        </p>
        <span className="hunt-target hunt-target-large" aria-live="polite">
          {num(game.target)}
        </span>
        <p className="flex-1 text-right leading-tight sideways:text-center">
          <span role="timer" className={`block font-display text-2xl font-bold tabular-nums ${left <= 5 ? 'text-warn' : ''}`}>
            {fill(s.secondsN, { n: Math.max(0, left) })}
          </span>
          <span className="font-bold text-dim tabular-nums">{fill(s.foundN, { n: game.scores[game.turn] })}</span>
        </p>
      </div>
      <div className={`${BOARD_AREA} hunt-table sideways:h-full`}>
        <NumberMap map={game.map} found={game.found} wrong={wrong} onNumber={tap} />
      </div>
    </div>
  );
}
