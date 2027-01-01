import { useEffect, useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { ResultList } from '@/games/shared/results/ResultList';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate, type Sound } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import {
  finish,
  hide,
  newGame,
  nextRound,
  put,
  ranking,
  show,
  takePhone,
  winners,
  type Game,
  type GameConfig,
  type Picture,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../remember-the-pictures.css';
import { Answers } from './Answers';
import { PicturePlaces } from './PicturePlaces';
import { PictureTile } from './PictureTile';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(
    () => newGame(config, first),
    (g) => (g.phase === 'over' ? winners(g) : null)
  );
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const { phase, turn, round, rounds, scores, table } = game;
  const alone = names.length === 1;
  const over = phase === 'over';

  const go = (next: Game, sound: Sound) => {
    playSound(sound);
    setGame(next);
  };
  const hideTable = () => {
    vibrate(40);
    go(hide(game), 'card');
  };
  const goOn = () => {
    const next = nextRound(game);
    go(next, next.phase === 'over' ? 'win' : 'card');
  };

  let screen: React.ReactNode;
  if (phase === 'pass') {
    screen = (
      <PassPhone name={names[turn]} color={PLAYER_COLORS[turn]} onReady={() => setGame(takePhone(game))}>
        {s.secret}
      </PassPhone>
    );
  } else if (phase === 'place') {
    screen = (
      <PicturePlaces
        key={`${round} ${turn}`}
        game={game}
        name={names[turn]}
        onPut={(place, picture) => go(put(game, place, picture), 'paper')}
        onDone={() => go(finish(game), 'good')}
      />
    );
  } else if (phase === 'look') {
    screen = <Look table={table} seconds={config.seconds} onHide={hideTable} />;
  } else if (phase === 'shown') {
    screen = (
      <div className="picture-screen">
        <Message title={s.answers}>{fill(s.round, { n: round, all: rounds })}</Message>
        <Answers game={game} names={names} />
        <Button onClick={goOn} wide>
          {round === rounds ? s.result : s.nextRound} <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Button>
      </div>
    );
  } else if (over) {
    const best = winners(game);
    screen = (
      <div className="mx-auto grid h-full max-w-md content-center gap-4 p-4 sideways:gap-2 sideways:p-2">
        <Message
          title={
            alone
              ? s.finished
              : fill(best.length > 1 ? s.winTogether : s.wins, { name: best.map((p) => names[p]).join(' & ') })
          }
        >
          {fill(s.most, { n: rounds * table.length })}
        </Message>
        <ResultList
          names={names}
          rows={ranking(game).map((player) => ({
            player,
            won: best.includes(player),
            text: count(s.points, scores[player]),
          }))}
        />
        <ResultButtons onAgain={onAgain} onHome={onHome} />
      </div>
    );
  } else {
    screen = (
      <div className="picture-screen">
        <div className="grid gap-3 sideways:gap-2">
          <PlayerList
            names={names}
            active={null}
            value={(p) => num(scores[p])}
            valueLabel={(p) => count(s.points, scores[p])}
          />
          <Message title={fill(s.round, { n: round, all: rounds })}>{alone ? s.readyAlone : s.ready}</Message>
        </div>
        <Table table={table} back />
        <Button onClick={() => go(show(game), 'card')} wide>
          <Eye className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.show}
        </Button>
      </div>
    );
  }

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={over ? 'min-h-(--screen)' : 'h-(--screen)'}>{screen}</div>
    </GameFrame>
  );
}

function Table({ table, back = false }: { table: Picture[]; back?: boolean }) {
  const { s } = useGameTexts(TEXTS);
  return (
    <div className="picture-room">
      <ul className="picture-table" data-size={table.length} aria-hidden={back}>
        {table.map((picture, place) => (
          <li key={place} aria-label={back ? undefined : s.pictures[picture]}>
            <PictureTile picture={picture} back={back} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The pictures for everybody, until the time is over or everybody has seen enough. */
function Look({ table, seconds, onHide }: { table: Picture[]; seconds: number; onHide: () => void }) {
  const { s, num } = useGameTexts(TEXTS);
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = window.setTimeout(() => (left > 1 ? setLeft(left - 1) : onHide()), 1000);
    return () => window.clearTimeout(id);
    // onHide is new on every render, and must not start the second again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);
  return (
    <div className="picture-screen">
      <div className="text-center">
        <p className="font-display text-2xl leading-tight font-bold sideways:text-xl">{s.look}</p>
        <p role="timer" className="mt-1 font-display text-4xl leading-none font-bold text-accent tabular-nums">
          {num(left)}
        </p>
      </div>
      <Table table={table} />
      <Button onClick={onHide} wide>
        <EyeOff className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.hide}
      </Button>
    </div>
  );
}
