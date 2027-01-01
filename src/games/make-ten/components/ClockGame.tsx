import { useRef } from 'react';
import { Play } from 'lucide-react';
import { BOARD_AREA, BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultScreen } from '@/games/shared/results/ResultScreen';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useCountdown } from '@/games/shared/hooks/useCountdown';
import { Button } from '@/games/shared/ui/Button';
import { highest, useKept } from '@/games/shared/flow/useKept';
import { newClock, start, take, timeUp, type Clock } from '../logic/clock';
import { SECONDS, type GameConfig } from '../logic/config';
import { best } from '../logic/turns';
import { TEXTS } from '../texts';
import { Numbers } from './Numbers';

export function ClockGame({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newClock(names.length, first),
    (g) => (g.phase === 'over' ? highest(g.scores) : null),
    (g) => g.phase === 'ready'
  );
  const { phase, turn, scores } = game;
  // a tap can come at the very moment the time is over, so both start from the newest state
  const now = useRef(game);
  const change = (next: Clock) => {
    now.current = next;
    setGame(next);
  };

  if (phase === 'over') {
    const winners = best(scores);
    const order = scores.map((_, p) => p).sort((a, b) => scores[b] - scores[a]);
    return (
      <GameFrame onQuit={onQuit}>
        <ResultScreen
          title={names.length === 1 ? s.finished : winTitle(winners.map((p) => names[p]))}
          note={fill(s.inSeconds, { n: SECONDS })}
          names={names}
          rows={order.map((player) => ({
            player,
            won: winners.includes(player),
            text: count(s.pointsN, scores[player]),
          }))}
          onAgain={onAgain}
          onHome={onHome}
        />
      </GameFrame>
    );
  }
  return (
    <GameFrame onQuit={onQuit}>
      {phase === 'ready' ? (
        <div className="mx-auto grid h-(--screen) max-w-md content-center gap-6 p-4 sideways:gap-3">
          <PlayerList
            names={names}
            active={turn}
            value={(p) => num(scores[p])}
            valueLabel={(p) => count(s.pointsN, scores[p])}
          />
          <Message title={fill(s.turn, { name: names[turn] })}>{fill(s.clockHow, { n: SECONDS })}</Message>
          <Button onClick={() => change(start(now.current))} wide>
            <Play className="h-5 w-5" aria-hidden="true" /> {s.go}
          </Button>
        </div>
      ) : (
        <Minute
          key={turn}
          game={game}
          name={names[turn]}
          onTen={(squares) => {
            playSound('good');
            vibrate(20);
            change(take(now.current, squares));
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

function Minute({
  game,
  name,
  onTen,
  onTimeUp,
}: {
  game: Clock;
  name: string;
  onTen: (squares: number[]) => void;
  onTimeUp: () => void;
}) {
  const { s, fill, count } = useGameTexts(TEXTS);
  const { left } = useCountdown(SECONDS, onTimeUp);
  return (
    <div className={`${BOARD_SCREEN} grid-rows-[auto_minmax(0,1fr)]!`}>
      <div className="flex items-center justify-between gap-3 sideways:flex-col sideways:justify-center sideways:self-center">
        <p className="min-w-0 leading-tight sideways:w-full sideways:text-center">
          <span className="block truncate font-bold text-dim">{name}</span>
          <span className="font-display text-xl font-bold tabular-nums" aria-live="polite">
            {count(s.pointsN, game.scores[game.turn])}
          </span>
        </p>
        <span
          role="timer"
          className={`shrink-0 font-display text-3xl font-bold tabular-nums ${left <= 5 ? 'text-warn' : ''}`}
        >
          {fill(s.secondsN, { n: left })}
        </span>
      </div>
      <div className={`${BOARD_AREA} sideways:h-full`}>
        <Numbers board={game.board} color={PLAYER_COLORS[game.turn]} onTen={onTen} />
      </div>
    </div>
  );
}
