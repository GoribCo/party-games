import { Dices, Layers2 } from 'lucide-react';
import type { DiceFace, GameState, Message } from '../logic/types';
import { playerColor } from '../logic/constants';
import { GameActions, QuitButton } from '@/games/shared/flow/GameActions';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { TurnIndicator } from './TurnIndicator';
import { PlayerBoard, PlayerSummary } from './PlayerBoard';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { coveredBy, goesOn, usesCards } from '../logic/engine';

interface GameBoardProps {
  state: GameState;
  freshSlot: [number, number] | null;
  onRoll: () => void;
  onPass: () => void;
  onQuit: () => void;
}

export function GameBoard({ state, freshSlot, onRoll, onPass, onQuit }: GameBoardProps) {
  const active = state.players[state.activePlayerIndex];
  const color = playerColor(active.colorIndex);
  const finishedCount = state.players.filter((p) => p.finished).length;
  const stillPlaying = state.players.filter((p) => !p.finished);
  const { s, fill } = useGameTexts(TEXTS);
  const { message, players } = state;
  const cards = usesCards(state.rule);
  const start = goesOn(state.rule) ? s.startChain : s.startTurn;
  /** The next tap takes a card, not the die. */
  const drawing = goesOn(state.rule) || state.draws > 0;
  const text = !message
    ? ''
    : message.kind === 'turn'
      ? fill(start, { name: players[message.player].name })
      : message.kind === 'filled'
        ? fill(s.filled, { n: message.roll })
        : message.kind === 'again'
          ? s.again
          : message.kind === 'draws'
            ? fill(message.n === 1 ? s.drawOne : s.drawMany, { n: message.n })
            : message.kind === 'under'
              ? fill(s.under, { n: message.roll })
              : message.kind === 'tens'
                ? fill(s.makesTen, { a: message.roll, n: coveredBy('ten', message.roll) })
                : message.kind === 'cardEnd' && state.rule === 'ten'
                  ? `${fill(s.tenGone, { a: message.roll, n: coveredBy('ten', message.roll) })} ${fill(s.turn, { name: players[message.next].name })}`
                  : message.kind === 'more'
                    ? `${fill(message.placed ? s.covered : s.noPlace, { n: message.roll })} ${fill(s.left, { n: message.left })}`
                    : message.kind === 'cardEnd'
                      ? `${fill(message.placed ? s.covered : s.noPlace, { n: message.roll })} ${fill(s.turn, { name: players[message.next].name })}`
                      : message.kind === 'knocked'
                        ? fill(s.knocked, {
                            n: message.roll,
                            victim: players[message.victim].name,
                            name: players[message.next].name,
                          })
                        : message.kind === 'taken'
                          ? fill(s.taken, { n: message.roll, name: players[message.next].name })
                          : `${fill(s.complete, { name: players[message.player].name })} ${fill(start, { name: players[message.next].name })}`;

  const canRoll = !state.rolling && !active.finished;
  const canPass = !cards && !state.rolling && !state.lastRoll && !active.finished;

  return (
    <div className="bg-paper">
      <GameActions unsaved>
        <QuitButton onClick={onQuit} />
      </GameActions>

      {/* one screen without scrolling; a phone held sideways has the board on the left */}
      <div className="mx-auto grid h-(--screen) max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-2.5 p-3 sm:gap-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[minmax(0,1fr)_17rem] sideways:grid-rows-[auto_auto_minmax(0,1fr)] sideways:gap-2 sideways:p-2">
        <TurnIndicator player={active} turnNumber={state.turnNumber} rolling={state.rolling} />

        <div
          className="grid gap-1.5 sideways:col-start-2"
          style={{ gridTemplateColumns: `repeat(${state.players.length}, minmax(0, 1fr))` }}
          aria-label={fill(s.finishedCount, { n: finishedCount, total: state.players.length })}
        >
          {state.players.map((p, i) => (
            <PlayerSummary
              key={p.id}
              player={p}
              active={i === state.activePlayerIndex}
              narrow={state.players.length > 2}
            />
          ))}
        </div>

        <PlayerBoard
          player={active}
          active
          cards={cards}
          freshSlot={freshSlot}
          className="sideways:col-start-1 sideways:row-span-3 sideways:row-start-1"
        />

        <div className="flex flex-col gap-2.5 rounded-2xl border border-line bg-tint p-3 sm:p-4 sideways:col-start-2 sideways:justify-between sideways:gap-1.5 sideways:p-2">
          <div className="flex items-center gap-4 sideways:gap-3">
            {drawing || state.isCard ? (
              <NumberCard value={state.isCard && !state.rolling ? state.lastRoll : null} />
            ) : (
              <DiceRollAnimation
                rolling={state.rolling}
                value={(state.isCard ? 1 : (state.lastRoll ?? 1)) as DiceFace}
                size={64}
              />
            )}
            <div aria-live="polite" className="min-w-0 flex-1">
              <MessageBanner
                kind={
                  !message
                    ? 'idle'
                    : message.kind === 'more' || message.kind === 'cardEnd'
                      ? message.placed
                        ? 'good'
                        : 'bad'
                      : KIND[message.kind]
                }
                text={text}
              />
            </div>
          </div>
          <div className="flex gap-2.5">
            {!cards && (
              <button
                onClick={onPass}
                disabled={!canPass}
                className="rounded-2xl border border-ink/20 px-4 text-sm font-bold text-ink/80 transition active:scale-95 disabled:opacity-30"
              >
                {s.pass}
              </button>
            )}
            <button
              onClick={onRoll}
              disabled={!canRoll}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-xl font-extrabold whitespace-nowrap transition-all sideways:py-2 sideways:text-lg ${
                canRoll
                  ? `text-white ${color.fill} active:scale-95 animate-glow`
                  : 'cursor-not-allowed bg-ink/10 opacity-50'
              }`}
            >
              {drawing ? <Layers2 className="h-6 w-6" /> : <Dices className="h-6 w-6" />}
              {drawing
                ? message?.kind === 'under'
                  ? s.takeUnder
                  : s.drawCard
                : state.rolling && !state.isCard
                  ? s.rolling
                  : s.roll}
            </button>
          </div>
        </div>
      </div>

      {/* on wide screens, the finished game's other boards are under it */}
      {stillPlaying.length < state.players.length && (
        <div className="mx-auto max-w-3xl px-4 pb-6 max-md:hidden sideways:hidden">
          <h3 className="mb-2 px-1 text-xs font-extrabold text-ink/70">{s.otherBoards}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {state.players
              .filter((p) => p.id !== active.id)
              .map((p) => (
                <PlayerBoard key={p.id} player={p} active={false} className="h-72" />
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

type MessageKind = 'idle' | 'good' | 'bad' | 'win';

const KIND: Record<Exclude<Message['kind'], 'more' | 'cardEnd'>, MessageKind> = {
  turn: 'idle',
  filled: 'good',
  again: 'good',
  draws: 'idle',
  under: 'good',
  tens: 'good',
  knocked: 'bad',
  taken: 'bad',
  complete: 'win',
};

function MessageBanner({ kind, text }: { kind: MessageKind; text: string }) {
  if (!text) return <div className="min-h-[2.5rem]" />;
  const styles: Record<MessageKind, string> = {
    idle: 'bg-ink/10 text-ink/80 border-transparent',
    good: 'bg-accent/15 text-accent border-accent/40',
    bad: 'bg-lucky-500/25 text-warn border-lucky-400/40',
    win: 'bg-accent/15 text-accent border-accent',
  };
  return (
    <div
      key={text}
      className={`animate-floatUp rounded-xl border px-3 py-2 text-center text-sm leading-snug font-extrabold sideways:text-xs ${styles[kind]}`}
    >
      {text}
    </div>
  );
}
