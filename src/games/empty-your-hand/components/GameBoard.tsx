import { useState } from 'react';
import { Dices, Layers2 } from 'lucide-react';
import { BOARD_SCREEN_NARROW, Message } from '@/games/shared/board/BoardParts';
import { DiceRollAnimation } from '@/games/shared/dice/DiceRollAnimation';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import { ResultList } from '@/games/shared/results/ResultList';
import { rollDice, type DiceFace } from '@/games/shared/dice/rollDice';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { call, newGame, play, ranking, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../empty-your-hand.css';
import { AllHands, Hand } from './Hand';

const ROLL_MS = 800;
/** How long everybody sees what a roll did before the next player's hand comes. */
const SEE_MS = 1600;

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(() => newGame(config, first), byWinners);
  /** The game before the roll that is being shown, so that thrown cards can still be seen. */
  const [before, setBefore] = useState<Game | null>(null);
  const [rolling, setRolling] = useState<DiceFace | null>(null);
  const { run } = useDelay();
  const { s, fill, count, num, winTitle } = useGameTexts(TEXTS);
  const { last, winners } = game;
  const called = game.rule === 'called';
  const over = winners.length > 0 && before === null;
  // whose hand is on the table: the player who has just rolled, and after that the next one
  const player = before && last ? last.player : game.turn;
  const cards = before && last && last.thrown.length > 0 ? before.hands[player] : game.hands[player];

  /** Lets everybody see what happened before the game goes on. */
  const show = (next: Game) => {
    const { thrown, drawn } = next.last!;
    playSound(thrown.length > 0 ? 'good' : drawn ? 'paper' : 'bad');
    if (thrown.length > 0) vibrate(25);
    setGame(next);
    setBefore(game);
    setRolling(null);
    run(() => {
      setBefore(null);
      if (next.winners.length > 0) playSound('win');
    }, SEE_MS);
  };
  const roll = () => {
    if (called) return show(call(game));
    const number = rollDice();
    setRolling(number);
    playSound('roll');
    run(() => show(play(game, number)), ROLL_MS);
  };

  const what =
    last &&
    (called
      ? count(s.calledN, last.thrown.length, { number: last.number })
      : last.thrown.length > 0
        ? count(s.threw, last.thrown.length)
        : last.drawn
          ? fill(s.drew, { n: last.number })
          : fill(s.nothing, { n: last.number }));
  const news = over
    ? s.empty
    : called
      ? (what ?? s.startCalled)
      : before
        ? what
        : last
          ? `${names[last.player]}: ${what}`
          : s.start;

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN_NARROW}>
        <PlayerList
          names={names}
          active={called && !over ? null : over ? (winners.length === 1 ? winners[0] : null) : player}
          value={(p) => num(game.hands[p].length)}
          valueLabel={(p) => count(s.left, game.hands[p].length)}
        />
        <Message
          title={
            over ? winTitle(winners.map((p) => names[p])) : called ? s.forAll : fill(s.turn, { name: names[player] })
          }
          warn={before !== null && last !== null && last.thrown.length === 0}
        >
          {news}
        </Message>
        {over ? (
          <div className="grid content-center sideways:col-start-2 sideways:row-span-3 sideways:row-start-1">
            <ResultList
              names={names}
              rows={ranking(game).map((p) => ({
                player: p,
                won: winners.includes(p),
                text: count(s.left, game.hands[p].length),
              }))}
            />
          </div>
        ) : called ? (
          <AllHands hands={(before ?? game).hands} names={names} thrown={before ? last!.thrown : []} />
        ) : (
          <Hand
            key={player}
            cards={cards}
            thrown={before ? last!.thrown : []}
            drawn={before ? last!.drawn : null}
            label={fill(s.handOf, { name: names[player] })}
          />
        )}
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center gap-4 justify-self-center">
            {called ? (
              <NumberCard value={last?.number ?? null} />
            ) : (
              <DiceRollAnimation rolling={rolling !== null} value={(last?.number ?? 1) as DiceFace} size={64} />
            )}
            <button
              disabled={rolling !== null || before !== null}
              onClick={roll}
              className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-4 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60 sideways:py-3"
              style={{ background: called ? '#24407c' : PLAYER_COLORS[player] }}
            >
              {called ? (
                <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <Dices className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}{' '}
              {called ? s.drawCard : s.roll}
            </button>
          </div>
        )}
      </div>
    </GameFrame>
  );
}
