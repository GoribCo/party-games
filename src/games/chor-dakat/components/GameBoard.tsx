import { useState } from 'react';
import { ArrowRight, EyeOff } from 'lucide-react';
import { GameActions, QuitButton } from '@/games/shared/flow/GameActions';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import {
  everyoneHasChit,
  isCorrect,
  isLastRound,
  nextPicker,
  playerWith,
  roleOf,
  suspects,
  target,
  totals,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { useTexts } from '../texts';
import { Chit, PLAYER_COLORS, PlayerBadge } from './Chit';

interface GameBoardProps {
  game: Game;
  config: GameConfig;
  /** The person looking at their own chit now. */
  viewing: Player | null;
  onTake: (chit: number) => void;
  onHide: () => void;
  onAccuse: (suspect: Player) => void;
  onNext: () => void;
  onQuit: () => void;
}

const mainButton =
  'flex w-full max-w-md items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-lg font-extrabold text-paper transition active:scale-95 sideways:py-2';

export function GameBoard({ game, config, viewing, onTake, onHide, onAccuse, onNext, onQuit }: GameBoardProps) {
  const { s, fill } = useTexts();
  const { seats } = config;
  const picker = nextPicker(game, seats);
  // between two people the phone changes hands, and nobody sees or takes a paper until it has arrived
  const [arrived, setArrived] = useState('');
  const handover = `${game.round}-${picker}`;
  const several = seats.filter((seat) => seat.kind === 'human').length > 1;
  const passing = several && picker !== null && seats[picker].kind === 'human' && arrived !== handover;
  const quit = () => {
    if (window.confirm(s.quit)) onQuit();
  };

  return (
    <div className="bg-paper text-ink">
      <GameActions>
        <QuitButton onClick={quit} />
      </GameActions>

      {/* one screen without scrolling */}
      <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:gap-2 sideways:p-2">
        <ScoreBar game={game} seats={seats} active={viewing ?? picker ?? playerWith(game, 'police')} />
        {viewing !== null ? (
          <Peek game={game} name={seats[viewing].name} player={viewing} onHide={onHide} />
        ) : picker !== null && passing ? (
          <div className="row-span-3 min-h-0">
            <PassPhone
              key={handover}
              name={seats[picker].name}
              color={PLAYER_COLORS[picker]}
              onReady={() => setArrived(handover)}
            >
              {fill(s.takeSecret, { name: seats[picker].name })}
            </PassPhone>
          </div>
        ) : picker !== null ? (
          <Table game={game} config={config} picker={picker} onTake={onTake} />
        ) : (
          everyoneHasChit(game) && <Showdown game={game} config={config} onAccuse={onAccuse} onNext={onNext} />
        )}
      </div>
    </div>
  );
}

function Message({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div aria-live="polite" className="min-h-16 text-center sideways:min-h-0">
      <p className="font-display text-2xl leading-tight font-bold wrap-break-word sideways:text-xl">{title}</p>
      <p className="mt-1 font-semibold text-dim sideways:mt-0 sideways:text-sm">{children}</p>
    </div>
  );
}

/** The folded chits, for the next player to take one. */
function Table({
  game,
  config,
  picker,
  onTake,
}: {
  game: Game;
  config: GameConfig;
  picker: Player;
  onTake: (chit: number) => void;
}) {
  const { s, fill } = useTexts();
  const { name, kind } = config.seats[picker];
  const human = kind === 'human';
  const alone = config.seats.filter((seat) => seat.kind === 'human').length === 1;
  return (
    <>
      <Message title={fill(human ? s.take : s.takes, { name })}>
        {!human ? s.computerFair : alone ? s.takeAlone : fill(s.takeSecret, { name })}
      </Message>
      <div className="chit-table">
        <div className="chits">
          {game.chits.map((_, chit) => {
            const owner = game.picks.indexOf(chit);
            const taken = owner !== -1;
            return (
              <button
                key={`${game.round}-${chit}`}
                className="chit-button"
                disabled={taken || !human}
                aria-label={
                  taken
                    ? fill(s.takenBy, { n: chit + 1, name: config.seats[owner].name })
                    : fill(s.takeChit, { n: chit + 1 })
                }
                onClick={() => onTake(chit)}
              >
                <span className={`block h-full transition-opacity ${taken ? 'chit-taken' : ''}`}>
                  <Chit
                    role={null}
                    tilt={chit}
                    back={
                      taken ? (
                        <PlayerBadge player={owner} name={config.seats[owner].name} className="h-9 w-9 text-lg" />
                      ) : null
                    }
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-center text-sm font-semibold text-dim">
        {fill(s.round[target(game)], { n: game.round, total: config.rounds })}
      </p>
    </>
  );
}

/** One person's own chit. */
function Peek({ game, name, player, onHide }: { game: Game; name: string; player: Player; onHide: () => void }) {
  const { s, fill } = useTexts();
  const role = roleOf(game, player)!;
  const wanted = target(game);
  const advice =
    role === 'babu' ? s.safe : role === 'police' ? s.youLookFor[wanted] : role === wanted ? s.hunted : s.notYou[wanted];
  return (
    <>
      <Message title={fill(s.youAre[role], { name })}>{advice}</Message>
      <div className="chit-table">
        <div className="chit-big">
          <Chit role={role} tilt={player} />
        </div>
      </div>
      <button onClick={onHide} className={`${mainButton} justify-self-center`}>
        <EyeOff className="h-5 w-5" /> {s.hide}
      </button>
    </>
  );
}

/** Babu and Police are open; the Police choose between the other two. Then everything is open. */
function Showdown({
  game,
  config,
  onAccuse,
  onNext,
}: {
  game: Game;
  config: GameConfig;
  onAccuse: (suspect: Player) => void;
  onNext: () => void;
}) {
  const { s, fill, num } = useTexts();
  const { seats } = config;
  const police = playerWith(game, 'police');
  const wanted = target(game);
  const done = game.guess !== null;
  const right = isCorrect(game);
  const human = seats[police].kind === 'human';
  const closed = suspects(game);
  const points = done ? game.history[game.history.length - 1] : null;

  return (
    <>
      {done ? (
        <Message title={right ? fill(s.found[wanted], { name: seats[police].name }) : s.escaped[wanted]}>
          {right
            ? fill(s.nothing, { name: seats[game.guess!].name })
            : fill(s.itWas, { name: seats[playerWith(game, wanted)].name })}
        </Message>
      ) : (
        <Message title={fill(s.find[wanted], { name: seats[police].name })}>
          {human ? s.showAll : fill(s.thinking, { name: seats[police].name })}
        </Message>
      )}
      <div className="chit-table">
        <div className="chits">
          {seats.map((seat, p) => {
            const role = roleOf(game, p)!;
            const open = done || !closed.includes(p);
            const canAccuse = !done && human && closed.includes(p);
            const face = (
              <span className="grid h-full grid-rows-[minmax(0,1fr)_auto] gap-1.5">
                <Chit role={open ? role : null} tilt={p} back="?">
                  {done && game.guess === p && <span className="stamp">{right ? s.caught : s.notMe}</span>}
                </Chit>
                <span className="flex min-w-0 items-center justify-center gap-1.5 text-base font-bold">
                  <PlayerBadge player={p} name={seat.name} className="h-6 w-6 text-xs" />
                  <span className="truncate">{seat.name}</span>
                  {points && (
                    <span className={`font-extrabold tabular-nums ${points[p] ? 'text-accent' : 'text-warn'}`}>
                      {points[p] ? `+${num(points[p])}` : num(0)}
                    </span>
                  )}
                </span>
              </span>
            );
            return canAccuse ? (
              <button
                key={p}
                className="chit-button chit-suspect"
                aria-label={fill(s.accuse, { name: seat.name })}
                onClick={() => onAccuse(p)}
              >
                {face}
              </button>
            ) : (
              <div key={p} className="min-h-0 min-w-0">
                {face}
              </div>
            );
          })}
        </div>
      </div>
      {done ? (
        <button onClick={onNext} className={`${mainButton} justify-self-center`}>
          {isLastRound(game, config) ? s.seeWinner : s.nextRound} <ArrowRight className="h-5 w-5" />
        </button>
      ) : (
        <p className="text-center text-sm font-semibold text-dim">{s.scoring[wanted]}</p>
      )}
    </>
  );
}

function ScoreBar({ game, seats, active }: { game: Game; seats: GameConfig['seats']; active: Player }) {
  const { s, num } = useTexts();
  const sums = totals(game);
  return (
    <ul className="grid grid-cols-4 gap-1.5" aria-label={s.total}>
      {seats.map((seat, p) => (
        <li
          key={p}
          aria-current={p === active || undefined}
          className={`flex min-w-0 flex-col items-center rounded-xl border px-1 py-1 sm:flex-row sm:gap-2 sm:px-2.5 sideways:flex-row sideways:gap-2 sideways:px-2 ${p === active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
        >
          <span className="max-w-full min-w-0 flex-1 truncate text-xs font-bold sm:text-sm">{seat.name}</span>
          <span className="text-lg leading-tight font-extrabold tabular-nums">{num(sums[p])}</span>
        </li>
      ))}
    </ul>
  );
}
