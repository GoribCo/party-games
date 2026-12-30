import { ArrowRight, EyeOff, Volume2, VolumeX } from 'lucide-react';
import { GameActions, QuitButton } from '../../shared/GameActions';
import {
  everyoneHasChit,
  isCorrect,
  isLastRound,
  nextPicker,
  playerWith,
  POINTS,
  roleOf,
  suspects,
  target,
  totals,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { Chit, PlayerBadge, ROLE_LOOK } from './Chit';

interface GameBoardProps {
  game: Game;
  config: GameConfig;
  /** The person looking at their own chit now. */
  viewing: Player | null;
  muted: boolean;
  onToggleMute: () => void;
  onTake: (chit: number) => void;
  onHide: () => void;
  onAccuse: (suspect: Player) => void;
  onNext: () => void;
  onQuit: () => void;
}

const mainButton =
  'flex w-full max-w-md items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-lg font-extrabold text-paper transition active:scale-95 sideways:py-2';

export function GameBoard({ game, config, viewing, muted, onToggleMute, onTake, onHide, onAccuse, onNext, onQuit }: GameBoardProps) {
  const { seats } = config;
  const picker = nextPicker(game, seats);
  const quit = () => {
    if (window.confirm('Quit this game?')) onQuit();
  };

  return (
    <div className="bg-paper text-ink">
      <GameActions>
        <button onClick={onToggleMute} aria-label="Sound" aria-pressed={!muted} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/10">
          {muted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
        </button>
        <QuitButton onClick={quit} />
      </GameActions>

      {/* one screen without scrolling */}
      <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:gap-2 sideways:p-2">
        <ScoreBar game={game} seats={seats} active={viewing ?? picker ?? playerWith(game, 'police')} />
        {viewing !== null ? (
          <Peek game={game} name={seats[viewing].name} player={viewing} onHide={onHide} />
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
function Table({ game, config, picker, onTake }: { game: Game; config: GameConfig; picker: Player; onTake: (chit: number) => void }) {
  const { name, kind } = config.seats[picker];
  const human = kind === 'human';
  const alone = config.seats.filter((s) => s.kind === 'human').length === 1;
  return (
    <>
      <Message title={human ? `${name}, take a chit` : `${name} takes a chit`}>
        {!human ? 'The computer cannot see the others either.' : alone ? 'Tap one to open it.' : `Only ${name} may look at the phone now.`}
      </Message>
      <div className="chits">
        {game.chits.map((_, chit) => {
          const owner = game.picks.indexOf(chit);
          const taken = owner !== -1;
          return (
            <button
              key={`${game.round}-${chit}`}
              className="chit-button"
              disabled={taken || !human}
              aria-label={taken ? `Chit ${chit + 1}, taken by ${config.seats[owner].name}` : `Take chit ${chit + 1}`}
              onClick={() => onTake(chit)}
            >
              <span className={`block h-full transition-opacity ${taken ? 'chit-taken' : ''}`}>
                <Chit role={null} tilt={chit} back={taken ? <PlayerBadge player={owner} name={config.seats[owner].name} className="h-9 w-9 text-lg" /> : null} />
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-center text-sm font-semibold text-dim">
        Round {game.round} of {config.rounds}: the Police look for the {ROLE_LOOK[target(game)].name}
      </p>
    </>
  );
}

/** One person's own chit. */
function Peek({ game, name, player, onHide }: { game: Game; name: string; player: Player; onHide: () => void }) {
  const role = roleOf(game, player)!;
  const hunted = role === target(game);
  const advice = {
    babu: 'You are safe. You will show your chit.',
    police: `You will look for the ${ROLE_LOOK[target(game)].name}.`,
    dakat: hunted ? 'The Police look for you. Keep a straight face!' : 'The Police look for the Chor, not for you.',
    chor: hunted ? 'The Police look for you. Keep a straight face!' : 'The Police look for the Dakat, not for you.',
  }[role];
  return (
    <>
      <Message title={`${name}, you are ${ROLE_LOOK[role].name}, ${ROLE_LOOK[role].meaning}`}>{advice}</Message>
      <div className="grid">
        <div className="chit-big">
          <Chit role={role} tilt={player} />
        </div>
      </div>
      <button onClick={onHide} className={`${mainButton} justify-self-center`}>
        <EyeOff className="h-5 w-5" /> Hide my chit
      </button>
    </>
  );
}

/** Babu and Police are open; the Police choose between the other two. Then everything is open. */
function Showdown({ game, config, onAccuse, onNext }: { game: Game; config: GameConfig; onAccuse: (suspect: Player) => void; onNext: () => void }) {
  const { seats } = config;
  const police = playerWith(game, 'police');
  const hunted = ROLE_LOOK[target(game)].name;
  const done = game.guess !== null;
  const right = isCorrect(game);
  const human = seats[police].kind === 'human';
  const closed = suspects(game);
  const points = done ? game.history[game.history.length - 1] : null;

  return (
    <>
      {done ? (
        <Message title={right ? `${seats[police].name} found the ${hunted}!` : `Wrong! The ${hunted} got away`}>
          {right ? `${seats[game.guess!].name} gets nothing this round.` : `It was ${seats[playerWith(game, target(game))].name}. The Police get nothing.`}
        </Message>
      ) : (
        <Message title={`${seats[police].name}, find the ${hunted}!`}>
          {human ? 'Show everyone the phone, then tap the one you suspect.' : `${seats[police].name} is thinking…`}
        </Message>
      )}
      <div className="chits">
        {seats.map((seat, p) => {
          const role = roleOf(game, p)!;
          const open = done || !closed.includes(p);
          const canAccuse = !done && human && closed.includes(p);
          const face = (
            <span className="grid h-full grid-rows-[minmax(0,1fr)_auto] gap-1.5">
              <Chit role={open ? role : null} tilt={p} back="?">
                {done && game.guess === p && <span className="stamp">{right ? 'Caught!' : 'Not me!'}</span>}
              </Chit>
              <span className="flex min-w-0 items-center justify-center gap-1.5 text-base font-bold">
                <PlayerBadge player={p} name={seat.name} className="h-6 w-6 text-xs" />
                <span className="truncate">{seat.name}</span>
                {points && <span className={`font-extrabold tabular-nums ${points[p] ? 'text-accent' : 'text-warn'}`}>{points[p] ? `+${points[p]}` : 0}</span>}
              </span>
            </span>
          );
          return canAccuse ? (
            <button key={p} className="chit-button chit-suspect" aria-label={`Accuse ${seat.name}`} onClick={() => onAccuse(p)}>
              {face}
            </button>
          ) : (
            <div key={p} className="min-h-0 min-w-0">
              {face}
            </div>
          );
        })}
      </div>
      {done ? (
        <button onClick={onNext} className={`${mainButton} justify-self-center`}>
          {isLastRound(game, config) ? 'See the winner' : 'Next round'} <ArrowRight className="h-5 w-5" />
        </button>
      ) : (
        <p className="text-center text-sm font-semibold text-dim">
          Right: Police {POINTS.police}, {hunted} 0. Wrong: Police 0.
        </p>
      )}
    </>
  );
}

function ScoreBar({ game, seats, active }: { game: Game; seats: GameConfig['seats']; active: Player }) {
  const sums = totals(game);
  return (
    <ul className="grid grid-cols-4 gap-1.5" aria-label="Points">
      {seats.map((seat, p) => (
        <li
          key={p}
          aria-current={p === active || undefined}
          className={`flex min-w-0 flex-col items-center rounded-xl border px-1 py-1 sm:flex-row sm:gap-2 sm:px-2.5 sideways:flex-row sideways:gap-2 sideways:px-2 ${p === active ? 'border-accent bg-accent/10' : 'border-line bg-tint'}`}
        >
          <span className="max-w-full min-w-0 flex-1 truncate text-xs font-bold sm:text-sm">{seat.name}</span>
          <span className="text-lg leading-tight font-extrabold tabular-nums">{sums[p]}</span>
        </li>
      ))}
    </ul>
  );
}
