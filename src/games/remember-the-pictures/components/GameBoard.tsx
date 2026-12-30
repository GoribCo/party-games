import { useEffect, useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { MAIN_BUTTON, Message } from '../../shared/BoardParts';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { PassPhone } from '../../shared/PassPhone';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerList } from '../../shared/PlayerList';
import { ResultButtons } from '../../shared/ResultButtons';
import { ResultList } from '../../shared/ResultList';
import { useGameTexts } from '../../shared/texts';
import { ranking, winners, type Game, type Picture } from '../logic/engine';
import { TEXTS } from '../texts';
import { Answers } from './Answers';
import { PicturePlaces } from './PicturePlaces';
import { PictureTile } from './PictureTile';

interface GameBoardProps {
  game: Game;
  names: string[];
  /** How long everybody may look. */
  seconds: number;
  onShow: () => void;
  onHide: () => void;
  onPhone: () => void;
  onPut: (place: number, picture: Picture | null) => void;
  onDone: () => void;
  onNext: () => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, names, seconds, onShow, onHide, onPhone, onPut, onDone, onNext, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const { phase, turn, round, rounds, scores, table } = game;
  const alone = names.length === 1;
  const over = phase === 'over';
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
  };

  let screen: React.ReactNode;
  if (phase === 'pass') {
    screen = (
      <PassPhone name={names[turn]} color={PLAYER_COLORS[turn]} onReady={onPhone}>
        {s.secret}
      </PassPhone>
    );
  } else if (phase === 'place') {
    screen = <PicturePlaces key={`${round} ${turn}`} game={game} name={names[turn]} onPut={onPut} onDone={onDone} />;
  } else if (phase === 'look') {
    screen = <Look table={table} seconds={seconds} onHide={onHide} />;
  } else if (phase === 'shown') {
    screen = (
      <div className="picture-screen">
        <Message title={s.answers}>{fill(s.round, { n: round, all: rounds })}</Message>
        <Answers game={game} names={names} />
        <button onClick={onNext} className={MAIN_BUTTON}>
          {round === rounds ? s.result : s.nextRound} <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    );
  } else if (over) {
    const best = winners(game);
    screen = (
      <div className="mx-auto grid h-full max-w-md content-center gap-4 p-4 sideways:gap-2 sideways:p-2">
        <Message title={alone ? s.finished : fill(best.length > 1 ? s.winTogether : s.wins, { name: best.map((p) => names[p]).join(' & ') })}>
          {fill(s.most, { n: rounds * table.length })}
        </Message>
        <ResultList names={names} rows={ranking(game).map((player) => ({ player, won: best.includes(player), text: count(s.points, scores[player]) }))} />
        <ResultButtons onAgain={onAgain} onHome={onHome} />
      </div>
    );
  } else {
    screen = (
      <div className="picture-screen">
        <div className="grid gap-3 sideways:gap-2">
          <PlayerList names={names} active={null} value={(p) => num(scores[p])} valueLabel={(p) => count(s.points, scores[p])} />
          <Message title={fill(s.round, { n: round, all: rounds })}>{alone ? s.readyAlone : s.ready}</Message>
        </div>
        <Table table={table} back />
        <button onClick={onShow} className={MAIN_BUTTON}>
          <Eye className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.show}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      <div className={over ? 'min-h-(--screen)' : 'h-(--screen)'}>{screen}</div>
    </div>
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
      <button onClick={onHide} className={MAIN_BUTTON}>
        <EyeOff className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.hide}
      </button>
    </div>
  );
}
