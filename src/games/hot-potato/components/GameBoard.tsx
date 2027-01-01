import { useEffect, useEffectEvent } from 'react';
import { ArrowRight, Flame, Shuffle } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import { gameNow, later } from '@/games/shared/clock';
import {
  bang,
  fuse,
  goOn,
  HEARTS,
  isOut,
  light,
  newGame,
  nextHolder,
  otherTopic,
  pass,
  roundOf,
  ROUNDS,
  winnersOf,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { Potato } from './Potato';
import '../hot-potato.css';

/** The potato ticks faster and faster. */
const SLOW_TICK = 800;
const FAST_TICK = 260;
/** A second tap just after the first is the same hand, not the next player. */
const HAND_MS = 450;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, names.length, s.topics.length, first),
    (g) => (g.phase === 'over' ? winnersOf(g) : null),
    (g) => g.phase !== 'running'
  );
  const { rule, bangs, holder, phase } = game;
  const over = phase === 'over';
  const running = phase === 'running';
  const winners = winnersOf(game);
  const settled = useLag(holder, HAND_MS) === holder;
  const topic = s.topics[game.topics[game.topic]];
  const hearts = (p: number) => HEARTS - bangs[p];

  const explode = useEffectEvent(() => {
    const next = bang(game);
    playSound('bang');
    vibrate([300, 80, 300]);
    setGame(next);
  });
  useEffect(() => {
    if (!running) return;
    const length = fuse() * 1000;
    const start = gameNow();
    const stopFuse = later(explode, length);
    let stopTick = () => {};
    const tick = (n: number) => {
      const burnt = Math.min(1, (gameNow() - start) / length);
      playSound('tick', n % 2);
      stopTick = later(() => tick(n + 1), SLOW_TICK + (FAST_TICK - SLOW_TICK) * burnt);
    };
    tick(0);
    return () => {
      stopFuse();
      stopTick();
    };
  }, [running]);

  const give = () => {
    playSound('slap');
    vibrate(20);
    setGame(pass(game));
  };
  const left = hearts(holder);
  const news = over
    ? rule === 'out'
      ? s.lastOne
      : s.fewest
    : phase === 'bang'
      ? rule === 'stay'
        ? count(s.bangs, bangs[holder])
        : left > 0
          ? count(s.heartsLeft, left)
          : fill(s.isOut, { name: names[holder] })
      : running
        ? s.quick
        : rule === 'stay'
          ? fill(s.potatoOf, { n: roundOf(game), all: ROUNDS })
          : s.howTo;
  const card = (
    <>
      <span className="potato-topic">
        <small>{s.topic}</small>
        <strong>{topic}</strong>
      </span>
      <Potato state={phase === 'bang' || over ? 'bang' : phase} />
    </>
  );
  const colors = { '--player': PLAYER_COLORS[holder] } as React.CSSProperties;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : holder}
      value={(p) => (rule === 'stay' ? num(bangs[p]) : hearts(p) > 0 ? '♥'.repeat(hearts(p)) : '–')}
      valueLabel={(p) =>
        rule === 'stay'
          ? count(s.bangs, bangs[p])
          : isOut(game, p)
            ? fill(s.isOut, { name: names[p] })
            : count(s.heartsLeft, hearts(p))
      }
      title={
        over
          ? winTitle(winners.map((p) => names[p]))
          : phase === 'bang'
            ? fill(s.bang, { name: names[holder] })
            : running
              ? fill(s.turn, { name: names[holder] })
              : fill(s.starts, { name: names[holder] })
      }
      news={news}
      warn={phase === 'bang'}
      over={over}
      action={
        running ? (
          <p className="max-w-md text-center text-lg leading-tight font-bold sideways:text-base">
            {fill(s.tapPass, { name: names[nextHolder(game)] })}
          </p>
        ) : phase === 'bang' ? (
          <Button
            onClick={() => {
              playSound('tap');
              setGame(goOn(game));
            }}
            wide
          >
            {s.next} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : (
          <div className="grid w-full max-w-md grid-cols-2 gap-3 *:flex *:min-w-0 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-2 *:py-3.5 *:leading-tight *:font-extrabold *:transition *:active:scale-95 sideways:*:py-2">
            <button onClick={() => setGame(otherTopic(game))} className="border border-ink/25">
              <Shuffle className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.another}
            </button>
            <button onClick={() => setGame(light(game))} className="bg-ink text-paper">
              <Flame className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.light}
            </button>
          </div>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      {running ? (
        <button
          onClick={give}
          disabled={!settled}
          className="potato-table potato-hand"
          style={colors}
          aria-label={`${topic}. ${fill(s.tapPass, { name: names[nextHolder(game)] })}`}
        >
          {card}
        </button>
      ) : (
        <div className="potato-table">{card}</div>
      )}
    </BoardLayout>
  );
}
